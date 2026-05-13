<template>
	<view style="position:absolute;height: 100%;width: 100%;">
		<view
			:style="{height: '100%',position: 'absolute',width:'100%',left:0,top:mainTop+'px',zIndex: 0,backgroundColor: '#05050f'}">
			<view class="swiper-item" >
				<home ref="productBoard"></home>
			</view>
		</view>
		<!-- <version v-if="loadTrue"></version> -->
		
		<uni-popup ref="popup" type="message">
			<uni-popup-message :type="type" :message="message"></uni-popup-message>
		</uni-popup>
	</view>
</template>

<script>
	import moment from '@/common/js/moment.js';
	import boardTop from "../../components/boardTop.vue"
	import productBoard1 from "./productBoard1.vue" //总览看板 
	import productBoard2 from "./productBoard2.vue" //设备看板 
	import home from "./home.vue" //首页
	let timer_main = null
	let mainDuration = 5 * 60 * 1000
	export default {
		components: {
			boardTop,
			productBoard1,
			productBoard2,
			home
		},
		watch: {
			currentIndex(newv) {

			}
		},
		data() {
			return {
				type: "",
				message: "",
				adminAccount: 'admin',
				adminPassword: 'admin12345',
				formData: {
					address: 'http://'
				},
				showSetting: false,
				loadTrue: false,
				topTitle: "",
				board0NextTimeDuration: 30 * 60000, //第一个大屏自动切换第二个大屏的间隔时间
				mainTop: 0,
				indicatorDots: false,
				autoplay: true,
				interval: 40000,
				duration: 30000,
				currentIndex: 0,
				MyMar: '',
				xScale: '',
				yScale: '',
				Today: "",
				timer: null,
				autoRefresh: true
			}
		},
		onReachBottom() {},
		beforeDestroy() { //组件销毁前清空定时器
			if (timer_main) {
				clearTimeout(timer_main)
			}
		},
		onShow() {
// #ifdef APP-PLUS
			plus.screen.unlockOrientation(); //解除锁定屏幕方向
			plus.screen.lockOrientation('landscape-primary'); //锁死屏幕方向为横屏
			plus.navigator.setFullscreen(false);

			// #endif
		},
		mounted() {
			this.loadTrue = true
			let doc = this
			uni.getSystemInfo({
				success: function(res) {
					doc.windowWidth = res.windowWidth
					doc.windowHeight = res.windowHeight
					doc.xScale = res.windowWidth / 3840
					doc.yScale = res.windowHeight / 2160
				}
			})
			doc.refreshPage()
		},
		methods: {
			testHandLineOffMsg(res){
				this.$refs.productBoard.testHandLineOffMsg(res)
			},
			testAutoLineOffMsg(res){
				this.$refs.productBoard.testAutoLineOffMsg(res)
			},
			toSetting() {
				this.formData = {
					address: this.$store.state.addressURL ? this.$store.state.addressURL : 'http://'
				}
				this.showSetting = true
			},
			sureSetting() {
				if (this.formData.name != this.adminAccount || this.formData.password != this.adminPassword) {

					this.type = "error";
					this.message = '账号密码不正确';
					this.$refs.popup.open()
					return
				}
				if (!this.formData.address || this.formData.address == 'http://' || this.formData.address.indexOf(
						'http://') < 0) {
					this.type = "error";
					this.message = '请输入正确的接口地址';
					this.$refs.popup.open()
					return
				}
				this.$store.commit('setURL', this.formData.address)
				this.showSetting = false
				this.type = "success";
				this.message = '保存成功，即将重启程序';
				this.$refs.popup.open()
				setTimeout(()=>{
					//重启或刷新页面
					//#ifdef APP-PLUS
					plus.runtime.restart()
					//#endif
					
					//#ifdef H5
					location.reload();
					//#endif
				},2000)
				

			},
			//定时刷新页面
			refreshPage() {
				uni.hideLoading()
				let index = this.currentIndex
				// this.currentIndex = -1
				// this.$nextTick(function() {
				// 	this.currentIndex = index
				// 	this.$nextTick(function() {
				// 		// this.$refs.boardTop.loadData()
				// 			this.$refs.productBoard.loadData()
				// 	})

				// })

				let doc = this
				if (timer_main) {
					clearTimeout(timer_main)
				}
				timer_main = setTimeout(function() {
						doc.$refs.productBoard.loadData()
					doc.refreshPage()
				}, mainDuration)
			},
			toPre() {
				if (this.currentIndex == 0) {
					this.currentIndex = 3
				} else {
					this.currentIndex = this.currentIndex - 1
				}
				let doc = this
				if (timer_main) {
					clearTimeout(timer_main)
				}
				doc.refreshPage()

			},
			toNext() {
				if (this.currentIndex == 3) {
					this.currentIndex = 0
				} else {
					this.currentIndex = this.currentIndex + 1
				}
				let doc = this
				if (timer_main) {
					clearTimeout(timer_main)
				}
				doc.refreshPage()

			},
			logout() {
				uni.showModal({
					title: '提示',
					content: '确定退出登录?',
					success: function(res) {
						if (res.confirm) {
							uni.setStorageSync("UserID", null);
							uni.setStorageSync("UserCode", null);
							uni.setStorageSync("UserName", null);
							uni.setStorageSync("RoleName", null);
							uni.setStorageSync("token", null);
							uni.setStorageSync('userNameRE', null);
							uni.setStorageSync('userPwdRE', null);
							uni.reLaunch({
								url: '/pages/index/index'
							});
							if (timer_main) {
								clearTimeout(timer_main)
							}
						} else if (res.cancel) {}
					}
				})
			},
		}
	}
</script>

<style scoped>
	.board-top {
		position: absolute;
		/* height: 120px; */
		text-align: center;
		/* line-height: 120px; */
		color: #ffffff;
		/* background-color: #13132b; */
		z-index: 1;
		/* padding: 0 120px; */
	}

	.top-left {
		position: absolute;
		text-align: left;
		font-size: 30px;
		color: #7071a8;
	}

	.top-center {
		position: relative;
		width: 100%;
		height: 120px;
	}

	.top-center uni-image {
		height: 60px;
		margin: 30px 0;
	}

	.top-right {
		position: absolute;
		right: 120px;
		top: 0;
	}

	.top-right uni-image {
		height: 60px;
		margin: 30px 0;
		width: 108px;
	}

	.btn-next {
		position: absolute;
		bottom: 0;
		width: calc(100% - 20px);
		height: 30px;
		text-align: center;
		line-height: 30px;
		color: #fff;
		box-shadow: 0px 0px 5px #d8c5c5;
		margin: 10px;
		border-radius: 8px;
	}

	.swiper-btn {
		position: absolute;
		display: flex;
		z-index: 10;
		line-height: 30px;
		color: #fff;
	}

	.swiper-prev {
		margin: 0 10px;
		transform: rotateX(180deg);
	}

	.swiper-next {}

	.swiper-refresh {
		margin-right: 10px;
	}

	.swiper-prev i {
		border: 2px solid;
		/* border-radius: 25px; */
		padding: 2px;
	}

	.swiper-next i {
		border: 2px solid;
		/* border-radius: 25px; */
		padding: 2px;
	}

	.swiper-refresh i {
		font-size: 24px;
	}

	.logout-btn {
		position: absolute;
		display: flex;
		z-index: 10;
		line-height: 30px;
		right: 10px;
		color: #ffffff;
	}

</style>