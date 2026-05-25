<template>
	<view
		style="position: relative;width: calc(100%);bottom: 0;height: 60px;margin-top: 0px;transform: translateX(0px);"
		v-if="SystemSubtitleList.length>0">
		<view class="notice-container" :style="{ backgroundColor: currentBackColor }">

			<view class="marquee-box" id="marquee-box">
				<!-- 【核心修改1】：增加 marquee-content 层，把动画和样式加在这一层 -->
				<view class="marquee-content" id="marquee-content" :key="renderKey" :style="textStyle">
					<text class="marquee-text" v-html=" currentNotice.text" :style="{ color: currentForeColor }">
					</text>
				</view>
			</view>

		</view>
	</view>
</template>

<script>
	let timer0;
	export default {
		name: 'MarqueeNoticeBar',
		data() {
			return {
				Subtitle: {},
				SystemSubtitleList: [],
				notices: [],
				currentIndex: 0,
				isFetching: false,
				textStyle: {},
				renderKey: 0,
				// 【修改点1】：将单个定时器拆分为3个，用于管控整个动画生命周期
				timer1: null,
				timer2: null,
				timer3: null
			};
		},
		computed: {
			currentNotice() {
				return this.notices[this.currentIndex] || {};
			},
			currentBackColor() {
				return this.currentNotice.BackColor || 'inherit';
			},
			currentForeColor() {
				return this.currentNotice.ForeColor || '#000';
			},
			currentSpeed() {
				const speed = Number(this.currentNotice.Frequency);
				return speed > 0 ? speed : 60;
			}
		},
		mounted() {
			this.fetchNotices()
		},
		beforeDestroy() {
			if (timer0) {
				clearTimeout(timer0)
			}
			this.clearTimer();
		},
		methods: {
			getSystemSubtitle() {
				// ... 你的接口代码保持不变 ...
				return new Promise(resolve => {
					var sortFilter = {};
					sortFilter.SortConditions = [{
						"fieldName": "SubtitleSN",
						"operator": "ASC"
					}]
					var filters = [{
						FieldName: 'IsEnable',
						fieldValues: [1],
						Operator: 'Equals'
					}];
					sortFilter.filterConditions = filters;
					this.$http.post("/api/dashboard/GetSubtitleList", JSON.stringify(sortFilter)).then(res => {
						if (res.data.status == 200) {
							let result = JSON.parse(res.data.data).Collection
							this.SystemSubtitleList = result
							if (this.SystemSubtitleList.length > 0) {
								this.$nextTick(function(){
										this.$emit("visibleSubtitle", true)
								})
							} else {
								this.$emit("visibleSubtitle", false)
								if (timer0) clearTimeout(timer0)
								timer0 = setTimeout(() => {
									this.isFetching = false
									this.fetchNotices()
								}, 15 * 1000)
							}
							let arr = this.SystemSubtitleList.map(a => {
								return {
									id: a.SubtitleId,
									text: a.SubtitleContext,
									BackColor: a.BackColor,
									ForeColor: a.ForeColor,
									Frequency: a.Frequency
								}
							})
							resolve(arr)
						}
					}).catch(e => {})
				})
			},

			async fetchNotices() {
				if (this.isFetching) return;
				this.isFetching = true;
				this.clearTimer();

				try {
					const res = await this.getSystemSubtitle();
					if (res && res.length > 0) {
						this.notices = res;
						this.currentIndex = 0;
						this.startMarquee();
					} else {
						this.notices = [{
							id: 'empty',
							text: ''
						}];
						this.currentIndex = 0;
						this.startMarquee();
					}
				} catch (error) {
					console.error('获取公告异常', error);
				} finally {
					this.isFetching = false;
				}
			},

			startMarquee() {
				this.clearTimer(); // 起手必定先杀旧定时器
				if (!this.notices.length || !this.currentNotice.text) return;

				this.renderKey += 1;

				this.textStyle = {
					transform: `translate3d(0, 0, 0)`,
					transition: 'none'
				};

				this.$nextTick(() => {
					// 【修改点2】：给所有延时操作挂上专属定时器 ID
					this.timer1 = setTimeout(() => {
						this.measureNodes().then(({
							box,
							content
						}) => {
							if (!box || !content) return;

							const distance = content.width;
							const duration = distance / this.currentSpeed;

							this.timer2 = setTimeout(() => {
								this.textStyle = {
									transform: `translate3d(-100%, 0, 0)`,
									transition: `transform ${duration}s linear`
								};

								this.timer3 = setTimeout(() => {
									this.handleNoticeComplete(this.currentNotice);
								}, duration * 1000);

							}, 100);
						});
					}, 150);
				});
			},

			measureNodes() {
				return new Promise((resolve) => {
					const query = uni.createSelectorQuery().in(this);
					query.select('#marquee-box').boundingClientRect();
					query.select('#marquee-content').boundingClientRect();
					query.exec((res) => {
						resolve({
							box: res[0],
							content: res[1]
						});
					});
				});
			},

			handleNoticeComplete(item) {
				if (this.currentIndex >= this.notices.length - 1) {
					this.fetchNotices();
				} else {
					this.currentIndex += 1;
					this.startMarquee();
				}
			},

			// 【修改点3】：暴力清除所有阶段的定时器，杜绝残影和动画加速
			clearTimer() {
				if (this.timer1) clearTimeout(this.timer1);
				if (this.timer2) clearTimeout(this.timer2);
				if (this.timer3) clearTimeout(this.timer3);
				this.timer1 = null;
				this.timer2 = null;
				this.timer3 = null;
			}
		}
	};
</script>
<style scoped>
	.notice-container {
		display: flex;
		height: 100%;
		align-items: center;
		padding: 0 10px;
		overflow: hidden;
	}

	/* 跑马灯外层容器 */
	.marquee-box {
		flex: 1;
		height: 100%;
		overflow: hidden;
		position: relative;
		display: flex;
		align-items: center;
		/* 【核心修复】：强制锁死基础宽度，防止被 padding-left: 100% 无限撑大！ */
		width: 0;
	}

	/* 跑马灯内容层 */
	.marquee-content {
		/* 【核心修复1】：禁止 Flex 挤压！无论内容多宽，都保持原始宽度 */
		flex-shrink: 0;
		display: inline-block;

		/* 【核心修复2】：强制在一行显示 */
		white-space: nowrap;

		padding-left: 100%;

		will-change: transform;
		-webkit-transform: translateZ(0);
		transform: translateZ(0);
	}

	/* 跑马灯文字本身 */
	.marquee-text {
		display: inline-block;

		/* 【核心修复3】：双重保险，强制文字绝不换行 */
		white-space: nowrap;
		/* 防止部分低端安卓 App 在特殊字符（如标点或英文单词）处自动折行 */
		word-break: keep-all;

		font-size: 45px;
		line-height: 40px;
	}
</style>