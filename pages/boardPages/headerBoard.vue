<template>
	<view class="header">
		<image class='back-img' :src="backImg" style="width:1830px;height:100px;display: block;position: absolute;
		left: 0;top:-5px;border-radius: 8px;"></image>
		<view class="logo">
			<text class="logo-icon">
				<image :src="logImg" style="width:100px;height:40px;display: block;    border-radius: 6px;">
				</image>
			</text>
			<text class="company-name" style="z-index: 1;">
				<view>进联电子科技（上海）有限公司</view>
				<view style="font-size: 12px;font-weight: normal;">SHANGHAI SWITCHLAB CO.,LTD</view>
			</text>
		</view>
		<view class='board-name'>{{headName}}</view>
		<view class="time-display">
			<view>
				<text>{{ currentTime0 }}</text>
				<text style="display: inline-block;margin-left: 5px;width: 96px;">{{currentTime1}}</text>
				<i class="scutum-qiehuan21 scutumfont" style="font-size: 20px;margin-left: 10px;cursor: pointer;"
					tabindex="0" @click="changeSkin"></i>
			</view>
			<view style="text-align: right;padding-right: 30px;">
				{{currentTime2}}
			</view>

		</view>

	</view>
</template>

<script>
	let backImg = require("@/common/images/icon8.png")
	let logImg = require("@/common/images/JinLian.png")
	let timer0;
	export default {
		data() {
			return {
				backImg: backImg,
				logImg: logImg,
				currentTime0: '',
				currentTime1: '',
				currentTime2: "",
				currentServerTime: "",
				currentSkin: "", //1 深色 ；2 浅色;默认浅色
			}
		},
		props: {
			boardName: ""
		},
		computed: {
			headName() {
				switch (this.boardName) {
					case "plan": {
						return "计划看板 1-1F-P001";
						break;
					}
					case "quality": {
						return "质量看板";
						break;
					}
					case "ChongYaWuJinTotal": {
						return "冲压五金加工总览看板";
						break;
					}
					case "ChongYaDevice": {
						return "冲压车间看板";
						break;
					}
					case "GongYaDevice": {
						return "五金加工看板";
						break;
					}
					case "GongYaChongYaDevice": {
						return "冲压五金加工看板";
						break;
					}
					case "ZhuSuTotal": {
						return "注塑总览看板";
						break;
					}
					case "ZhuSuDevice": {
						return "注塑车间看板";
						break;
					}
					case "ZiDongTotal": {
						return "自动机总览看板";
						break;
					}
					case "ShouGongTotal": {
						return "手工线总览看板";
						break;
					}
					case "ShouGongZiDongTotal": {
						return "手工自动总览看板";
						break;
					}
					case "ZiDongProduct": {
						return "自动机车间看板";
						break;
					}
					case "ShouGongZiDongProduct": {
						return "手工自动车间看板";
						break;
					}
					case "ShouGongProduct": {
						return "手工线车间看板";
						break;
					}
					case "KaiGuanTotal": {
						return "开关总览看板";
						break;
					}
					case "KaiGuanProduct": {
						return "开关车间看板";
						break;
					}
					case "GuiDaoTotal": {
						return "轨道总览看板";
						break;
					}
					case "GuiDaoProduct": {
						return "轨道车间看板";
						break;
					}
				}
			}
		},
		mounted() {
			this.$http.post("/api/Server/GetNow").then(res => {
				if (this.$isApiSuccess(res)) {
					let result = this.$getApiData(res)
					let resultTime = this.$moment(result).format("YYYY-MM-DD HH:mm:ss")
					this.currentServerTime = resultTime
					this.startClock();
				}
			})
			this.currentSkin = uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2
		},
		methods: {
			startClock() {
				const update = () => {
					// let now = this.$moment(this.currentServerTime).format("YYYY-MM-DD HH:mm:ss") 
					// const now = new Date();
					// const year = now.getFullYear();
					// const month = String(now.getMonth() + 1).padStart(2, '0');
					// const day = String(now.getDate()).padStart(2, '0');
					// const hours = String(now.getHours()).padStart(2, '0');
					// const minutes = String(now.getMinutes()).padStart(2, '0');
					// const seconds = String(now.getSeconds()).padStart(2, '0');
					this.currentTime0 = this.$moment(this.currentServerTime).format("YYYY-MM-DD")
					this.currentTime1 = this.$moment(this.currentServerTime).format("HH:mm:ss")
					const weeks = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
					let w = this.$moment(this.currentServerTime).day()
					const week = weeks[w]
					// const week = weeks[now.getDay()];
					// this.currentTime0 = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
					this.currentTime2 = `${week}`;
					let next = this.$moment(this.currentServerTime).add(1, 'seconds').format("YYYY-MM-DD HH:mm:ss")
					this.currentServerTime = next
				};
				update();
				if (timer0) {
					clearInterval(timer0)
				}
				timer0 == setInterval(update, 1000);
			},
			changeSkin() {
				if (this.currentSkin == 1) {
					this.currentSkin = 2
				} else if (this.currentSkin == 2) {
					this.currentSkin = 1
				}
				uni.setStorageSync('currentSkin', this.currentSkin)
				this.$store.commit("setCurrentSkin", this.currentSkin)
				uni.$emit("changeSkin", this.currentSkin)
			}
		}
	}
</script>
<style lang="less">
	@import '@/common/css/skin.less';

	.board-name {
		font-size: 28px;
		letter-spacing: 2px;
		position: absolute;
		left: 0;
		right: 0;
		margin: auto;
		width: 50%;
		top: 0;
		bottom: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		padding-bottom: 20px;
		box-sizing: border-box;
	}

	.screen-wrapper-1 .board-name {
		top: 14px
	}
</style>