<template>
	<view style="position: absolute;width: 100%;bottom: 0;height: 40px;" v-if="Subtitle&&Subtitle.SubtitleContext">
		<uni-notice-bar scrollable single :text="Subtitle.SubtitleContext" :color="Subtitle.ForeColor"
			:background-color="Subtitle.BackColor" v-if="showNoticeBar"></uni-notice-bar>
	</view>
</template>

<script>
	import uniNoticeBar from '@/js_sdk/uni-notice-bar/uni-notice-bar.vue'
	let timeSubtitleOut;
	let timeSubtitle;
	export default {
		components: {
			uniNoticeBar,
		},
		data() {
			return {
				Subtitle: {},
				SystemSubtitleList: [],
				showNoticeBar: true,
			}
		},

		beforeDestroy() { //组件销毁前清空定时器

			if (timeSubtitleOut) {
				clearTimeout(timeSubtitleOut)
			}
			if (timeSubtitle) {
				clearTimeout(timeSubtitle)
			}

		},
		mounted() {
			this.getSystemSubtitle()
		},
		methods:{
			
			getSystemSubtitle() {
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
						if (this.SystemSubtitleList.length > 1) {
						this.$emit("visibleSubtitle",true)
							let arr = this.SystemSubtitleList.map(a => {
								return parseInt(a.Frequency)
							})
							let total = arr.reduce((total, num) => total + num, 0);
							this.setSubtitle(total)
						} else {
							this.Subtitle = this.SystemSubtitleList[0]
							this.showNoticeBar = true
						}
					}
				}).catch(e => {
			
				})
			},
			setSubtitle(total) {
				this.SystemSubtitleList.forEach((item, index) => {
					if (index == 0) {
						this.showNoticeBar = false
						this.Subtitle = item
						this.$nextTick(() => {
							this.showNoticeBar = true
						})
					}
					if (index < this.SystemSubtitleList.length - 1) {
						if (timeSubtitle) {
							clearTimeout(timeSubtitle)
						}
						timeSubtitle = setTimeout(() => {
							this.showNoticeBar = false
							this.Subtitle = this.SystemSubtitleList[index + 1]
							this.$nextTick(() => {
								this.showNoticeBar = true
							})
						}, item.Frequency * 1000)
					}
				})
				if (timeSubtitleOut) {
					clearTimeout(timeSubtitleOut)
				}
				timeSubtitleOut = setTimeout(() => {
					this.setSubtitle(total)
				}, total * 1000)
			},
		}
	}
</script>

<style scoped>
	
	.uni-noticebar {
		height: 100%;
		padding: unset;
	}
	
	/deep/.uni-noticebar__content-text {
		font-size: 20px;
		height: 100%;
		line-height: 40px;
	}
	
	/deep/.uni-noticebar__content-wrapper {
		height: 100%;
	}
	
	/deep/uni-radio .uni-radio-input {
		width: 36px;
		height: 36px;
	}
	
	/deep/uni-radio .uni-radio-input.uni-radio-input-checked:before {
		font-size: 40px;
	}
</style>