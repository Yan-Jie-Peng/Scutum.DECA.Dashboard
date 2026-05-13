<template>
	<view class="top-container">
		<view class="top-container1">
			<view class="header-logo" :style="{'background-image': 'url('+img+')'}"></view>
			 <!-- <view class="company">数腾</view> -->
				<!-- <view class="company">允大骅</view> -->
		</view>
		<view class="top-container2">{{title}}</view>
		<view class="top-container3">
				<text>{{Today}}</text>
				<text style="margin: 0 54px;">{{date}}</text>
				<text>{{weekday}}</text>
		</view>
	</view>
</template>

<script>
	import moment from '@/common/js/moment.js';
	let timer;
	let img=require("../common/images/home4.png")
	// let img=require("../common/images/sg_logo0.png")
	// let img=require("../common/images/logoYDH.png")
	export default {
		props: ["title"],
		data() {
			return {
				img:img,
				Today: "",
				date: "",
				weekday:"",
				weekzh:['周日','周一','周二','周三','周四','周五','周六',],
				weeken:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday',],
			}
		},
		mounted() {
			this.setData()

		},
		methods: {
			setData() {
				this.date = moment().format("HH:mm:ss")
				this.Today= moment().format("YYYY/MM/DD")
				if(uni.getStorageSync('language')=='en'){
					this.weekday=this.weeken[ moment().weekday()   ] 
				}else{
					this.weekday=this.weekzh[ moment().weekday()   ] 
				}
				if (timer) {
					clearTimeout(timer)
				}
				timer = setTimeout(() => {
					this.setData()
				}, 1000)
			},
			
			toPre() {
				this.$emit("toPre0")
			},
			toNext() {
				this.$emit("toNext0")
			},
			toClose() {
				this.$emit("toClose0")
			},
			toSetting() {
				this.$emit("toSetting")
			}
		}
	}
</script>

<style scoped>
	.top-container {
		position: relative;
		/* height: 298px; */
		height: 268px;
		width: 100%;
		padding: 32px 98px;
		box-sizing: border-box;
		display: flex;
		justify-content: space-around;
	}

	.header-right {
		position: absolute;
		right: 154px;
		top: 256px;
	}

	.date {
		position: absolute;
		bottom: 0;
		right: 203px;
		font-size: 36px;
		font-family: Alibaba PuHuiTi;
		font-weight: bold;
		font-style: italic;
		color: #FFFFFF;
		line-height: 50px;
	}

	.header-icon {
		width: 36px;
		height: 36px;
		cursor: pointer;
	}

	.icon-right {
		margin-left: 16px;
	}
	.top-container2{
		margin: 0 30px;
		width: calc((100% - 90px) / 2 + 30px);
		background-color: #272a31;
		font-size: 48px;
	}
	.top-container1,.top-container3{
		display: flex;
		align-items: center;
		justify-content: center;
			width: calc((100% - 60px) / 4);
		background-color: #272a31;
	}
	.top-container2,.top-container3{
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 48px;
		font-weight: bold;
	}
	.top-container2{
		font-size: 80px;
	}
	.header-logo{
		/* width: 100px; */
		/* width: 180px; */
		width: 268px;
		height: 160px;
		background-size: contain;
		background-repeat: no-repeat;
		background-position:  center;
	} 
	.company{
		font-size: 60px;
		font-weight: bold;
		margin-left: 20px;
	}
</style>