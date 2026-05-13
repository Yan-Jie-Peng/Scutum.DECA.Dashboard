<template>
	<view class="board-out-config"
		:style="{width: '3840px',height: '2160px',transform: 'scale('+xScaleIn +','+yScaleIn +')','transform-origin': '0px 0px'}">
		<view class="board-out-line"></view>
		<view class='settingContainer' :style="{zIndex:2}">
			<view class='setting-in'>
			<!-- 	<view
					style="position: absolute;z-index: 1;top:20px;left:20px;color: #81abea;font-size: 34px;text-decoration: underline;"
					@click="downUpload"> <i style="font-size: 30px;" class="scutumfont scutum-xitongguanli"></i> 程式更新
				</view> -->
				<view class="setting-in-border">
					<view class='setting-title'>{{$t('Message.Access_Service')}}</view>
					<view class='setting-input-container'>
						<view style="width: 128px;"
							:class="$i18n.locale=='en'?'setting-input-name1':'setting-input-name'">
							{{$t('Message.Access_IPAddress')}}
						</view>
						<input type="text" v-model="formData.ConfigHttpIP" placeholder="" class='setting-input'
							@blur="changeIp" />
					</view>
					<view class="error-msg" v-if="showError">IP错误或网络异常</view>
					<view class='setting-input-container'>
						<view style="width: 128px;"
							:class="$i18n.locale=='en'?'setting-input-name1':'setting-input-name'">
							展示看板
						</view>
						<view class="radio-http ">
							<radio-group @change="radioChange2">
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="plan" :checked="formData.PageType == 'plan'"
										tabindex="0" /><span style="margin-left:34px">计划看板</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="quality" :checked="formData.PageType == 'quality'"
										tabindex="0" /><span style="margin-left:34px">质量看板</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="WuJinTotal"
										:checked="formData.PageType == 'WuJinTotal'" tabindex="0" /><span
										style="margin-left:34px">五金总览</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="ChongYaDevice"
										:checked="formData.PageType == 'ChongYaDevice'" tabindex="0" /><span
										style="margin-left:34px">冲压详情</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="GongYaDevice"
										:checked="formData.PageType == 'GongYaDevice'" tabindex="0" /><span
										style="margin-left:34px">攻牙详情</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="ZhuSuTotal"
										:checked="formData.PageType == 'ZhuSuTotal'" tabindex="0" /><span
										style="margin-left:34px">注塑总览</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="ZhuSuDevice"
										:checked="formData.PageType == 'ZhuSuDevice'" tabindex="0" /><span
										style="margin-left:34px">注塑详情</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="ZiDongTotal"
										:checked="formData.PageType == 'ZiDongTotal'" tabindex="0" /><span
										style="margin-left:34px">自动总览</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="ZiDongProduct"
										:checked="formData.PageType == 'ZiDongProduct'" tabindex="0" /><span
										style="margin-left:34px">自动详情</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="KaiGuanTotal"
										:checked="formData.PageType == 'KaiGuanTotal'" tabindex="0" /><span
										style="margin-left:34px">开关总览</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="KaiGuanProduct"
										:checked="formData.PageType == 'KaiGuanProduct'" tabindex="0" /><span
										style="margin-left:34px">开关详情</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="GuiDaoTotal"
										:checked="formData.PageType == 'GuiDaoTotal'" tabindex="0" /><span
										style="margin-left:34px">轨道总览</span>
								</label>
								<label class="radio" tabindex="0">
									<radio class="radio-btn" value="GuiDaoProduct"
										:checked="formData.PageType == 'GuiDaoProduct'" tabindex="0" /><span
										style="margin-left:34px">轨道详情</span>
								</label>

							</radio-group>
						</view>
					</view>
					<view class='setting-btn-container' style="padding-left: 196px;">
						<view class='setting-btn active-btn' style='background-color: #EBBB8D;color: #000;' tabindex="0"
							@click='sureSetting'>{{$t('Message.Operator_Confirm')}}</view>
					</view>
				</view>
			</view>
		</view>

		<uni-popup ref="popup" type="message">
			<uni-popup-message :type="type" :message="message"></uni-popup-message>
		</uni-popup>
	</view>
</template>
<script>
	let timerRefresh;
	import moment from '@/common/js/moment.js';

	let timerResize, timer, timerFocus;
	let defaultImg = require("@/common/images/default.png")
	import {
		IsIp
	} from '@/common/js/tools.js';
	export default {
		components: {

		},
		data(doc) {
			return {
				showError: false,
				formData: {
					ConfigHttpIP: "",
					PageType: "",
				},
				showSetting: false,
				boolRefresh: true,
				scaleSize: {
					xScaleIn: 0,
					yScaleIn: 0
				},
				StartDateTime: moment().subtract(9, "days").format("YYYY-MM-DD"),
				EndDateTime: moment().format("YYYY-MM-DD"),
				durationRefresh: 10000, //定时刷新看板.durationRefresh=0的时候，不定时刷新
				Today: "",
				date: "",
				weekday: "",
				weekzh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六', ],
				weeken: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', ],
				baseURL: uni.getStorageSync('HttpType') + "://" + uni.getStorageSync("HttpIP") + ":" + uni.getStorageSync(
					"HttpPort"),
				defaultImg: defaultImg,
				// defaultUrl:"@/common/images/default.png",
				type: "",
				message: "",
				windowWidth: 0,
				windowHeight: 0,
				xScaleIn: 0,
				yScaleIn: 0,
				blockList: [],
				spacing: 36, //方块的间距
				XNum: 10,
				YNum: 6,
				blockAllWidth: 3600, //方块区域的总宽度
				blockAllHeight: 1750, //方块区域的总高度
				blockWidth: 0, //方块宽
				blockHeight: 0, //方块高
				clickedBlock: [],
				currentClickBlock: [], //当前点击的区域块
				currentClickBlockObj: {},
				showCardPop: false,
				componentItems: [],
				choosedCardList: [], //选中的卡片设置
				cardAddressList: [],
				tabindex: 0,
				AreaList: []
			}
		},
		props: ["xScale", "yScale"],
		onLoad(option) {},
		computed: {
			i18n() {
				return this.$t('Service')
			},
		},
		beforeDestroy() { //组件销毁前清空定时器

		},

		watch: {

		},
		mounted() {
			let doc = this
			this.formData.ConfigHttpIP = uni.getStorageSync("ConfigHttpIP") ? uni.getStorageSync("ConfigHttpIP") :
				"http://192.168.76.121:10086"
			this.formData.PageType = uni.getStorageSync("PageType") ? uni.getStorageSync("PageType") : ""
			this.setSize()
			if (uni.getStorageSync("ConfigHttpIP")) {
				this.login().then(() => {
					// this.getArea()

				})
			} else {
				this.toShowSetting()
			}

			// #ifdef APP-PLUS
			plus.key.addEventListener("keydown", function(e) {
				let {
					keyCode
				} = e;

				if (keyCode == 82) {
					doc.showMenu()
				}
				//根据遥控器的keyCode值处理自己的业务  
				// console.log("keydown------->", keyCode);
				// uni.showToast({
				// 	title: "" + keyCode,
				// 	icon: 'none'
				// });
			});
			// #endif
		},
		onShow() {
			// #ifdef APP-PLUS
			plus.screen.lockOrientation('landscape-primary'); //锁死屏幕方向为横屏
			// #endif
		},
		onUnload() {
			this.boolRefresh = false
			if (timerRefresh) {
				clearTimeout(timerRefresh)
			}
			if (timerResize) {
				clearTimeout(timerResize)
			}
			if (timerFocus) {
				clearTimeout(timerFocus);
			}
		},
		methods: {
			radioChange2(evt) {
				let value = evt.detail.value
				this.$set(this.formData, "PageType", value)
			},
			changeIp() {
				let doc = this
				let defaultURL = doc.formData.ConfigHttpIP
				doc.$store.commit('setBaseURL', defaultURL)

				doc.login().then(r => {
					// this.getArea()
					doc.showError = false
				}).catch(e => {
					this.AreaList = []
					doc.$store.commit('setBaseURL', "")
					doc.type = 'error';
					doc.message = doc.$t('Notice.Access_ConnectFail');
					doc.$refs.popup.open();
					doc.showError = true
				})
			},
			getArea() {
				var sortFilter = {};
				var filters = [];
				sortFilter.FilterConditions = filters;
				return new Promise((resolve, reject) => {
					this.$http
						.post('/Api/FactoryModel/getAreaList', JSON.stringify(sortFilter))
						.then(res => {
							if (res.data.status == 200) {
								let result = JSON.parse(res.data.data).Collection
								this.AreaList = result
								resolve()
							} else {
								this.type = "error";
								this.message = this.$errorMsg(res.data)
								this.$refs.popup.open()
								reject()
							}
						})
				})
			},
			sureSetting() {
				let doc = this
				if (!this.formData.ConfigHttpIP) {
					this.type = 'warn';
					this.message = this.$t('Notice.Access_IPAddress');
					this.$refs.popup.open();
					return
				}
				if (!this.formData.PageType) {
					this.type = 'warn';
					this.message = "请选择展示看板"
					this.$refs.popup.open();
					return
				}

				let defaultURL = doc.formData.ConfigHttpIP

				uni.hideLoading()
				uni.setStorageSync("ConfigHttpIP", doc.formData.ConfigHttpIP);
				uni.setStorageSync("PageType", doc.formData.PageType);
				doc.$store.commit('setBaseURL', defaultURL)
				uni.showLoading({

				})
				doc.login().then(r => {
					doc.showSetting = false
					doc.showError = false
					let url;
					let PageType = doc.formData.PageType
					switch (PageType) {
						case "plan":
							url = "/pages/boardPages/planBoard2";
							break;
						case "quality":
							url = "/pages/boardPages/qualityBoard2";
							break;
							//总览
						case "WuJinTotal":
							url = "/pages/boardPages/OverviewBoard?name=WuJinTotal";
							break;
						case "ZhuSuTotal":
							url = "/pages/boardPages/OverviewBoard?name=ZhuSuTotal";
							break;
						case "ZiDongTotal":
							url = "/pages/boardPages/OverviewBoard?name=ZiDongTotal";
							break;
						case "KaiGuanTotal":
							url = "/pages/boardPages/OverviewBoard?name=KaiGuanTotal";
							break;
						case "GuiDaoTotal":
							url = "/pages/boardPages/OverviewBoard?name=GuiDaoTotal";
							break;
							//详情-设备   
						case "ChongYaDevice":
							url = "/pages/boardPages/deviceBoard2?name=ChongYaDevice";
							break;
						case "GongYaDevice":
							url = "/pages/boardPages/deviceBoard2?name=GongYaDevice";
							break;
						case "ZhuSuDevice":
							url = "/pages/boardPages/deviceBoard2?name=ZhuSuDevice";
							break;
							//详情-生产   
						case "ZiDongProduct":
							url = "/pages/boardPages/productBoard2?name=ZiDongProduct";
							break;
						case "KaiGuanProduct":
							url = "/pages/boardPages/productBoard2?name=KaiGuanProduct";
							break;
						case "GuiDaoProduct":
							url = "/pages/boardPages/productBoard2?name=GuiDaoProduct";
							break;

					}
					uni.navigateTo({
						url: url
					})

				}).catch(e => {
					doc.toShowSetting()
					uni.setStorageSync("ConfigHttpIP", "");
					uni.setStorageSync("PageType", "");
					doc.$store.commit('setBaseURL', "")
					doc.type = 'error';
					doc.message = doc.$t('Notice.Access_ConnectFail');
					doc.$refs.popup.open();
					doc.showError = true
				})
			},
			downUpload() {

			},
			login() {

				return new Promise((resolve, reject) => {
					this.$store.dispatch("login", ["admin", "000000"]).then(e1 => {
						this.showError = false
						uni.hideLoading()
						resolve()
					}).catch(e => {
						uni.hideLoading()
						this.showError = true
						this.toShowSetting()
						this.type = 'error';
						this.message = this.$t('Notice.Access_ConnectFail');
						this.$refs.popup.open();
						reject(e)
					})
				})
			},
			toShowSetting() {
				this.showSetting = true
				if (uni.getStorageSync("ConfigHttpIP")) {
					this.$set(this.formData, 'ConfigHttpIP', uni.getStorageSync("ConfigHttpIP"))
				}
				if (uni.getStorageSync("PageType")) {
					this.$set(this.formData, 'PageType', uni.getStorageSync("PageType"))
				}
			},
			initData() {
				if (timerRefresh) {
					clearTimeout(timerRefresh)
				}
				timerRefresh = setTimeout(() => {
					this.initData()
				}, this.durationRefresh)
			},
			getImg(img) {
				if (img) {
					return "url(" + this.$getPathByServerPath(img) + ")"
				}
			},
			setDate() {
				this.date = moment().format("HH:mm:ss")
				this.Today = moment().format("YYYY/MM/DD")
				if (uni.getStorageSync('language') == 'en') {
					this.weekday = this.weeken[moment().weekday()]
				} else {
					this.weekday = this.weekzh[moment().weekday()]
				}
				if (timer) {
					clearTimeout(timer)
				}
				timer = setTimeout(() => {
					this.setDate()
				}, 1000)
			},
			setSize() {
				return new Promise(resolve => {
					let self = this
					uni.getSystemInfo({
						success: function(res) {
							self.mainMoveX = 1800
							self.windowWidth = res.windowWidth
							self.windowHeight = res.windowHeight
							self.xScaleIn = res.windowWidth / 3840
							self.yScaleIn = res.windowHeight / 2160
							self.scaleSize = {
								xScaleIn: self.xScaleIn,
								yScaleIn: self.yScaleIn
							}
							resolve()
						},
						error: function() {
							resolve()
						}
					})
					this.screenWidth = this.$store.state.screenWidth
				})

			},
			//验证ip地址格式
			IsIp(data) {
				let reg =
					/^(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])\.(\d{1,2}|1\d\d|2[0-4]\d|25[0-5])$/
				return reg.test(data)
			}
		}
	}
</script>
<style>
</style>
<style lang="less" scoped>
	@spacing: var(--spacing); // 看板的每一块的间隔
	@marginWidth: 36px;
	@XNum: var(--XNum);
	@YNum: var(--YNum);

	*:focus {
		border: 5px solid #fff;
		box-sizing: border-box;
	}

	.board-out-config {
		position: absolute;
		background-color: #111315;
		padding: 122px 120px 126px 120px;
		box-sizing: border-box;
	}

	.board-back-image {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		bottom: 0;
		// background-image: url(@/common/images/new_backImg.png);
		background-size: 100% 100%;
		background-position: center;
		background-repeat: no-repeat;
	}

	.board-out-line {
		position: absolute;
		left: 26px;
		right: 26px;
		top: 40px;
		bottom: 30px;
		background-image: url(@/common/images/new_bg_line.png);
		background-size: 100% 100%;
		background-position: center;
		background-repeat: no-repeat;
	}

	.main-config {
		position: relative;
		width: 100%;
		height: 100%;
	}

	.main-head {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		height: 109.4px;
		// background-color: #43475d;
	}

	.main-right {
		position: absolute;
		right: 0;
		width: 272px;
		top: 0;
		bottom: 0;
	}

	.main-center {
		position: absolute;
		left: 0;
		right: 0;
		top: 145.4px;
		bottom: 0;
	}

	.main-block {
		position: absolute;
		// background-color: #43475d;
	}

	.main-block[checked="1"] {
		background-color: #9cd552;
	}

	.choosed-block {
		position: absolute;
	}

	.card-pop-container {
		position: fixed;
		left: 0;
		right: 0;
		top: 0;
		bottom: 0;
		background-color: rgba(33, 34, 36, 0.7);
	}

	.card-pop-head {
		position: absolute;
		padding-right: 120px;
		box-sizing: border-box;
		height: 180px;
		left: 0;
		right: 0;
		top: 800px;
		display: flex;
		align-items: center;
		background-color: #22232a;
	}

	.back-card-pop {
		position: absolute;
		right: 120px;
		width: 272px;
		height: 80px;
		line-height: 80px;
		background-color: #ebbb8d;
		font-size: 40px;
		color: #26293e;
		font-weight: bold;
		text-align: center;
	}

	.card-container {
		position: absolute;
		width: 100%;
		left: 0;
		bottom: 0;
		top: 980px;
		overflow: auto;
		padding: 0 86px 0 86px;
		box-sizing: border-box;
		background-color: #22232a;
	}

	.card-container::-webkit-scrollbar {
		/*滚动条整体样式*/
		width: 0px;
		/*高宽分别对应横竖滚动条的尺寸*/
		height: 0px;
	}

	.card-item {
		position: relative;
		width: calc((100% - 64px * 4) / 4);
		margin: 0 32px 60px 32px;
		height: 556px;
		float: left;
	}

	.card-item-img {
		position: relative;
		width: 100%;
		height: 480px;
		background-color: #4d505e;
		margin-bottom: 16px;
	}

	.icon-img {
		width: 100%;
		height: 100%;
	}

	.card-item-name {
		position: relative;
		width: 100%;
		height: 60px;
		background-color: rgba(77, 80, 94, 0.5);
		font-size: 36px;
		line-height: 60px;
		text-align: center;
		color: #fff;
	}

	.card-item:hover .card-item-name {
		color: #22232a;
		background-color: #9cd552;
	}

	.card-item:active .card-item-name {
		color: #22232a;
		background-color: #9cd552;
	}
</style>
<style scoped>
	.settingContainer {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		background-color: rgba(0, 0, 0, 1);
	}

	.setting-title {
		color: #fff;
		font-size: 60px;
		width: 100%;
		text-align: left;
		margin-bottom: 68px;
		padding-top: 100px;
		font-weight: bold;
	}

	.setting-in {
		position: absolute;
		width: 1440px;
		padding: 0 120px;
		box-sizing: border-box;
		height: 100%;
		margin: auto;
		right: 0;
		top: 0;
		background-color: #3F4369;
	}

	.setting-in-border {
		position: relative;
		width: calc(100% - 32px);
		height: calc(100% - 32px);
		// border: 8px solid #657C87;
		box-sizing: border-box;
	}

	.setting-input-container {
		position: relative;
		box-sizing: border-box;
		color: #fff;
		font-size: 32px;
		display: flex;
		justify-content: left;
		margin-bottom: 40px;
	}

	.setting-type {
		position: absolute;
		left: 218px;
		color: #5ACFFF;
		font-size: 32px;
		font-weight: bold;
		line-height: 80px;
	}

	.setting-type1 {
		position: absolute;
		left: 178px;
		color: #5ACFFF;
		font-size: 32px;
		font-weight: bold;
		line-height: 80px;
	}

	.setting-input-name {
		line-height: 80px;
		text-align: right;
		margin-right: 20px;
	}

	.setting-input-name1 {
		line-height: 80px;
		width: 260px;
		text-align: right;
		margin-right: 20px;
	}

	.setting-input {
		position: relative;
		width: 760px;
		height: 80px;
		background-color: #626689;
		color: #fff;
		font-size: 30px;
		padding-left: 20px;
		margin-left: 40px;
	}

	.setting-btn-container {
		position: relative;
		display: flex;
		width: 100%;
		justify-content: left;
		margin-top: 60px;
		padding-left: 160px;
		box-sizing: border-box;
	}

	.setting-btn {
		width: 464px;
		height: 100px;
		background: #000;
		color: #fff;
		font-size: 40px;
		margin-right: 40px;
		text-align: center;
		line-height: 104px;
		border-radius: 5px;
		font-weight: bold;
	}

	.error-msg {
		padding-left: 150px;
		color: red;
		font-size: 38px;
	}

	.menuContainer {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		background-color: transparent;
	}

	.menu-in {
		position: absolute;
		width: 960px;
		padding: 80px 80px;
		box-sizing: border-box;
		height: 100%;
		margin: auto;
		left: 0;
		top: 0;
		background-color: rgb(0, 0, 0, 0.7);
	}

	.menu-item {
		width: 100%;
		height: 200px;
		border-radius: 30px;
		margin-bottom: 50px;
		font-size: 60px;
		color: #c9c9c9;
		text-align: center;
		line-height: 200px;
	}

	.menu-item-active {
		background: #0075fa;
		color: #ffffff;
	}

	.radio-http {
		position: relative;
		padding-left: 20px;
		margin-left: 40px;
	}

	.radio {
		display: block;
		font-size: 32px;
		margin-top: 20px;
	}

	>>>uni-radio .uni-radio-input {
		width: 36px;
		height: 36px;

	}

	>>>uni-radio .uni-radio-input.uni-radio-input-checked:before {
		font-size: 28px;
	}
</style>