<template>
	<view class="board-out" v-if="shows" :style="{width: '3840px',height: '2160px',transform: 'scale('+xScaleIn +','+yScaleIn +')','transform-origin': '0px 0px'}">
		<view class="bottom-logo">
			<image class="bottom-logo-in" mode="heightFix" :src="OwnerInfo.OwnerLogo?OwnerInfo.OwnerLogo:defaultLogo" @error="imgerror"></image>
		</view>
		<view class="board-lang " v-show='!showSetting'>
			<button class="hp-iconfont hp-icon-fuhao-zhongwen active-btn active-btn-icon" @click="changeLang('zh-CN')" v-if="$i18n.locale=='en'" tabindex="0"></button>
			<button class="hp-iconfont hp-icon-fuhao-yingwen active-btn active-btn-icon" @click="changeLang('en')" v-else tabindex="0"></button>
		</view>
		<view class="board-content1" v-show='!showSetting'>
			<view class="content1-1" style="display: block;">
				<view class="chart1">
					<view :style="{transform: 'scale('+(1 / xScaleIn) +','+(1/ yScaleIn) +')','transform-origin': '0px 0px',width:(100 * xScaleIn+'%'),height:(100 * yScaleIn+'%')}">
						<l-echart ref="eCircle1"></l-echart>
					</view>
				</view>
				<view style="font-size: 144px;text-align: center;line-height: 150px;height: 150px;">{{time}}</view>
				<view style="font-size:36px ;text-align: center;line-height: 100px;height: 100px;">{{time1}} {{time2}}
				</view>
			</view>
			<view style="margin: 0 20px;display: flex;height: 1040px;">
				<view v-for="item,index in DashboardList" :key="index" v-show="DashboardList.length>0">
					<view class="content1-3" style="margin-right: 40px;" v-if="index % 2 === 0">
						<view class="content1-3-item" style="margin-bottom: 40px;" current="0" tabindex="0" @click="toShowPath(item.DashboardID)">
							<i :class="item.icon"></i>
							<view class="content1-text">{{$i18n.locale=='en'?item.Memo:item.DashboardName}}</view>
						</view>
						<view class="content1-3-item" style="margin-bottom: 40px;" current="0" tabindex="0" @click="toShowPath(DashboardList[index+1].DashboardID)" v-if="DashboardList[index+1]">
							<i :class="DashboardList[index+1].icon"></i>
							<view class="content1-text">{{$i18n.locale=='en'?DashboardList[index+1].Memo:DashboardList[index+1].DashboardName}}</view>
						</view>
					</view>
				</view>
			</view>
			<view style="position: absolute;width: 100%;bottom: 0;height: 160px;" v-if="Subtitle&&Subtitle.SubtitleContext">
				<uni-notice-bar scrollable single :text="Subtitle.SubtitleContext" :color="Subtitle.SubtitleForeColor" :background-color="Subtitle.SubtitleBackColor" v-if="showNoticeBar"></uni-notice-bar>
			</view>
		</view>
		<view class='settingContainer' v-show='showSetting' :style="{zIndex:2, width: '3840px',height: '2160px',transform: 'scale('+xScale +','+yScale +')','transform-origin': '0px 0px'}">
			<view class='setting-in'>
				<view class="setting-in-border">
					<view style="position: absolute;right: 0px;top:90px;" class="close_" tabindex="0" @click="showSetting=false" v-if="DashboardList.length>0">
						<i class="hp-icon-guanbi1 hp-iconfont" style="font-size: 60px;color: #fff;"></i>
					</view>
					<view class='setting-title'>{{$t('Message.Access_Setting')}}</view>
					<view class='setting-input-container'>
						<text style="margin-right: 60px;max-width: 290px;">{{$t('Message.Andon_Play_Methods')}}</text>
						<view class="radio-http">
							<radio-group @change="radioChange2">
								<label class="radio" style="margin-right: 198px;font-size: 40px;" tabindex="0">
									<radio class="radio-btn" value="1" :checked="formData.AndonType == '1'" tabindex="0" /><span style="margin-left:34px">{{$t('Message.Once')}}</span>
								</label>
								<label class="radio" style="font-size: 40px;" tabindex="0">
									<radio class="radio-btn" value="2" :checked="formData.AndonType == '2'" tabindex="0" /><span style="margin-left:34px">{{$t('Message.Continuous')}}</span>
								</label>
							</radio-group>
						</view>
					</view>

					<view class='setting-title'>{{$t('Message.Access_Service')}}</view>
					<view class='setting-input-container'>
						<view :class="$i18n.locale=='en'?'setting-input-name1':'setting-input-name'">
							{{$t('Message.Access_IPAddress')}}
						</view>
						<input type="text" v-model="formData.ConfigHttpIP" placeholder="" class='setting-input' />
					</view>
					<view class='setting-btn-container' style="">
						<view class='setting-btn active-btn' style='background-color: #EBBB8D;color: #000;' tabindex="0" @click='sureSetting'>{{$t('Message.Operator_Confirm')}}</view>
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
	import uCharts from '../../js_sdk/u-charts/u-charts.js';
	import moment from '@/common/js/moment.js';
	import uniNoticeBar from '@/js_sdk/uni-notice-bar/uni-notice-bar.vue'

	import * as echarts from '@/uni_modules/lime-echart/static/echarts.min'
	import boardTop from "../../components/boardTop.vue"

	import Vue from 'vue'
	import {
		hex_md5
	} from '../../common/js/md5.js';
	let timer = null
	let timerResize;
	let timeTicket;
	let timeSubtitleOut;
	let timeSubtitle;
	let timerLicense
	let defaultLogo = require("../../common/images/home4.png")
	export default {
		components: {
			uniNoticeBar,
			boardTop

		},
		data(doc) {
			return {
				shows: false,
				time: "",
				time1: "",
				time2: "",
				formData: {
					ConfigHttpIP: uni.getStorageSync("ConfigHttpIP") ? uni.getStorageSync("ConfigHttpIP") : "",
					AndonType: uni.getStorageSync("AndonType") ? uni.getStorageSync("AndonType") : "1",
				},
				showSetting: false,
				visibleChart: false,
				NengHaoPageNumber: 1, //能耗切分成5个一组，总共多少组
				currentNH: 0,
				NengHaoListAll: [], //能耗所有的数据列表
				NengHaoList: [], //能耗统计截取当前5个的列表
				currentDate: 1,
				circle1Width: 0,
				circle1Height: 0,
				circle2Width: 0,
				circle2Height: 0,
				circle3Width: 0,
				circle3Height: 0,
				xScaleIn1: 0,
				yScaleIn1: 0,
				type: "",
				message: "",
				xScaleIn: 0,
				yScaleIn: 0,
				SwiperLength: 0,
				windowWidth: 0,
				windowHeight: 0,
				showNoticeBar: true,
				Subtitle: {},
				SystemSubtitleList: [],
				FaultData: [],
				FaultDataList: [],
				OutputData: [],
				CompletionSummary: {},
				QualityInfoData: {},
				NengHaoPageIndex: 0,
				activeIndex1: 0,
				translateY1: 0,
				OwnerInfo: {},
				defaultLogo: defaultLogo,
				DashboardList: [],
				option1: {
					tooltip: {
						show: false,
					},
					backgroundColor: "rgba(0,0,0,0)",
					series: [{
							///////////////////////////////////////////////大表盘时针
							name: "小时",
							type: "gauge",
							radius: "55%", //仪表盘半径
							min: 0,
							max: 12,
							startAngle: 90,
							endAngle: -269.9999,
							splitNumber: 4,
							animation: 0,
							pointer: {
								//仪表盘指针
								length: "60%",
								width: 4,
							},
							itemStyle: {
								//仪表盘指针样式
								normal: {
									color: "#fff",
									shadowColor: "rgba(0, 0, 0, 0.5)",
									shadowBlur: 10,
									shadowOffsetX: 2,
									shadowOffsetY: 2,
								},
							},
							axisLine: {
								//仪表盘轴线样式
								show: 0,
								lineStyle: {
									color: [
										[1, "#337ab7"]
									],
									width: 10,
									shadowColor: "rgba(0, 0, 0, 0.8)",
									shadowBlur: 12,
									shadowOffsetX: 3,
									shadowOffsetY: 3,
								},
							},
							splitLine: {
								//分割线样式
								length: 0,
								lineStyle: {
									width: 2,
								},
							},
							axisTick: {
								//仪表盘刻度样式
								show: true,
								splitNumber: 5, //分隔线之间分割的刻度数
								length: 0, //刻度线长
								lineStyle: {
									color: ["#ffffff"],
								},
							},
							axisLabel: {
								show: true,
								distance: -15, //标签与刻度线的距离
								textStyle: {
									fontSize: 16,
									color: "rgba(255,255,255,0.8)"
								},
								formatter: function(value) {
									// switch (t + "") {
									//   case "12":
									// return "";
									// }
								},
							}, //刻度标签
							title: {
								show: 0,
							}, //仪表盘标题
							detail: {
								show: 0,
							}, //仪表盘显示数据
							data: [{}],
						},
						{
							///////////////////////////////////////////////大表盘分针
							name: "分钟",
							type: "gauge",
							radius: "70%", //仪表盘半径
							min: 0,
							max: 60,
							startAngle: 90,
							endAngle: -269.9999,
							splitNumber: 12,
							animation: 0,
							pointer: {
								//仪表盘指针
								length: "60%",
								width: 4,
							},
							itemStyle: {
								//仪表盘指针样式
								normal: {
									color: "#fff",
									shadowColor: "rgba(0, 0, 0, 0.5)",
									shadowBlur: 10,
									shadowOffsetX: 2,
									shadowOffsetY: 2,
								},
							},
							axisLine: {
								//仪表盘轴线样式
								show: true,
								lineStyle: {
									width: 1,
									color: [
										[1, "rgba(56, 125, 243, 0.2)"] //内边框线
									],
								},
							},
							splitLine: {
								//分割线样式
								length: 0,
								lineStyle: {
									width: 2,
								},
							},
							axisTick: {
								//仪表盘刻度样式
								show: false,
								splitNumber: 5, //分隔线之间分割的刻度数
								length: 5, //刻度线长
								lineStyle: {
									color: ["#ffffff"],
								},
							},
							axisLabel: {
								show: 0,
							}, //刻度标签
							title: {
								show: 0,
							}, //仪表盘标题
							detail: {
								show: 0,
							}, //仪表盘显示数据
							data: [{}],
						},
						{
							///////////////////////////////////////////////大表盘秒针
							name: "秒",
							type: "gauge",
							radius: "82%", //仪表盘半径
							min: 0,
							max: 60,
							startAngle: 90,
							endAngle: -269.9999,
							splitNumber: 12,
							animation: 0,
							pointer: {
								//仪表盘指针
								show: true,
								length: "60%",
								width: 4,
							},
							itemStyle: {
								//仪表盘指针样式
								normal: {
									color: "#fff",
									shadowColor: "rgba(0, 0, 0, 0.8)",
									shadowBlur: 10,
									shadowOffsetX: 4,
									shadowOffsetY: 4,
								},
							},
							axisLine: {
								//仪表盘轴线样式
								lineStyle: {
									color: [
										[1, "rgba(56, 125, 243, 0.3)"]
									], //最外边框的颜色
									width: 3,
								},
							},
							splitLine: {
								//分割线样式
								length: 0,
								lineStyle: {
									width: 2,
								},
							},
							axisTick: {
								//仪表盘刻度样式
								show: false,
								splitNumber: 5, //分隔线之间分割的刻度数
								length: 5, //刻度线长
								lineStyle: {
									color: ["#fff"],
								},
							},
							axisLabel: {
								//刻度标签
								show: false,
								distance: 6, //标签与刻度线的距离
								textStyle: {
									fontWeight: "bold",
									fontSize: 16,
								},
								formatter: function(t) {
									switch (t + "") {
										case "0":
											return "";
										case "5":
											return "1";
										case "10":
											return "2";
										case "15":
											return "3";
										case "20":
											return "4";
										case "25":
											return "5";
										case "30":
											return "6";
										case "35":
											return "7";
										case "40":
											return "8";
										case "45":
											return "9";
										case "50":
											return "10";
										case "55":
											return "11";
										case "60":
											return "12";
									}
								},
							},
							title: {
								show: 0,
							}, //仪表盘标题
							detail: {
								//仪表盘显示数据
								show: 0,
								formatter: "{value}",
								offsetCenter: [0, "60%"],
							},
							data: [{}],
						},
					],
				}

			}
		},
		props: ["xScale", "yScale"],
		onUnload() {},
		onLoad() {},
		computed: {
			i18n() {
				return this.$t('Service')
			}
		},
		beforeDestroy() { //组件销毁前清空定时器
			if (timer) {
				clearInterval(timer)
			}
			if (timeSubtitleOut) {
				clearTimeout(timeSubtitleOut)
			}
			if (timeSubtitle) {
				clearTimeout(timeSubtitle)
			}
			// if (timer_NengHao) {
			// 	clearTimeout(timer_NengHao)
			// }
			// if (timerReworkList) {
			// 	clearTimeout(timerReworkList)
			// }
		},
		async mounted() {
			// uni.clearStorageSync("ConfigHttpIP")
			this.setSize()
			this.setData()
			let doc = this
			uni.onWindowResize((res) => {
				if (timerResize) {
					clearTimeout(timerResize)
				}
				timerResize = setTimeout(() => {
					doc.setSize()
				}, 500)
			})

			if (this.$store.state.baseURL && uni.getStorageSync("ConfigHttpIP")) {
				this.login().then(r => {
					this.getOwner()
				}).catch(e => {
					this.type = "error";
					this.message = "连接失败"
					this.$refs.popup.open()
					this.toShowSetting()
					uni.setStorageSync("ConfigHttpIP", "");
					this.$store.commit('setBaseURL', "")
				})
			} else {
				this.toShowSetting()
			}
			// #ifdef APP-PLUS
			plus.key.addEventListener("keydown", function(e) {
				let {
					keyCode
				} = e;
				// uni.showToast({
				// 	title: "" + keyCode,
				// 	icon: 'none'
				// });
			});
			plus.key.addEventListener('backbutton', function(e) {

			})
			// #endif
		},
		onShow() {
			// #ifdef APP-PLUS
			plus.screen.lockOrientation('landscape-primary'); //锁死屏幕方向为横屏
			// #endif
		},
		methods: {
			imgerror() {
				this.OwnerInfo.OwnerLogo = null
			},
			getOwner() {
				this.$http.get("/api/Enterprise/GetEnterprise").then(res => {
					if (this.$isApiSuccess(res)) {
						// uni.showToast({
						// 	icon: "none",
						// 	title: "/api/owner/GetOwner成功"
						// })
						let result = this.$getApiData(res)
						result.OwnerLogo = result.EnterpriseLogo ? this.$getPathByServerPath(result
								.EnterpriseLogo) : result.OwnerLogo ? this.$getPathByServerPath(result.OwnerLogo) :
							""
						this.OwnerInfo = result
					} else {
						this.type = "error";
						this.message = this.$errorMsg(this.$getApiBody(res))
						this.$refs.popup.open()
					}
				})
			},
			changeLang(lan) {
				this.$i18n.locale = lan
				uni.setStorageSync('language', lan)
				uni.setLocale(lan)
			},

			radioChange(evt) {
				let value = evt.detail.value
				this.$set(this.formData, "HttpType", value)
				if (value == "http") {
					this.formData.HttpPort = uni.getStorageSync("HttpPort") ? uni.getStorageSync("HttpPort") : "10086"
					this.formData.ImagePort = uni.getStorageSync("ImagePort") ? uni.getStorageSync("ImagePort") : "10086"
					this.formData.WebsocketPort = uni.getStorageSync("WebsocketPort") ? uni.getStorageSync(
						"WebsocketPort") : "10089"
				}
				if (value == "https") {
					this.formData.HttpPort = ""
					this.formData.ImagePort = ""
					this.formData.WebsocketPort = ""
				}
			},
			radioChange2(evt) {
				let value = evt.detail.value
				this.$set(this.formData, "AndonType", value)

			},
			setData() {
				this.time = moment().format("HH:mm")
				this.time1 = moment().format("YYYY-MM-DD")
				let day = moment().day()
				switch (day) {
					case 0:
						this.time2 = this.$t('Message.Week_Sunday');
						break;
					case 1:
						this.time2 = this.$t('Message.Week_Monday');
						break;
					case 2:
						this.time2 = this.$t('Message.Week_Tuesday');
						break;
					case 3:
						this.time2 = this.$t('Message.Week_Wednesday');
						break;
					case 4:
						this.time2 = this.$t('Message.Week_Thursday');
						break;
					case 5:
						this.time2 = this.$t('Message.Week_Friday');
						break;
					case 6:
						this.time2 = this.$t('Message.Week_Saturday');
						break;
				}
				if (timer) {
					clearTimeout(timer)
				}
				timer = setTimeout(() => {
					this.setData()
				}, 1000)
			},
			setChart() {
				let echart = this.$refs['eCircle1']
				if (echart) {
					echart.init(echarts, chart => {
						let option = JSON.parse(JSON.stringify((this.option1)))
						option.series[0].axisLabel.formatter = function(e) { //formatter必须在这里设置才生效
							if (e + "" == "0") {
								return ""
							} else {
								return e + ""
							}
						}
						chart.setOption(option);
						if (timeTicket) {
							clearInterval(timeTicket);
						}
						timeTicket = setInterval(function() {
							var datetime = new Date();
							var year = datetime.getFullYear();
							var month = datetime.getMonth() + 1;
							var date = datetime.getDate();
							var h = datetime.getHours();
							var m = datetime.getMinutes();
							var s = datetime.getSeconds();
							var week = datetime.getDay();
							var ms = datetime.getMilliseconds();
							var minutes = m + s / 60;
							var hours_24 = h + m / 60;
							var hours_12;
							if (hours_24 > 12) {
								hours_12 = hours_24 - 12;
							} else {
								hours_12 = hours_24;
							}
							var seconds = s + ms / 1000;
							var cur_mon = new Date(year, month, 0);
							var cur_mon_count = cur_mon.getDate(); //当前月份总天数
							var month = month + date / cur_mon_count;
							if (month > 12) {
								month = month - 12;
							}
							var strmonth = datetime.getMonth() + 1;
							var str =
								year +
								"-" +
								checktime(strmonth) +
								"-" +
								checktime(date) +
								" " +
								checktime(h) +
								":" +
								checktime(m) +
								":" +
								checktime(s);
							option.series[0].data[0].value = hours_12.toFixed(2);
							option.series[1].data[0].value = minutes.toFixed(2);
							option.series[2].data[0].value = seconds.toFixed(2);
							chart.setOption(option);
						}, 100);

						function checktime(str) {
							if (str < 10) {
								return "0" + str;
							}
							return str;
						}
					})
				}
			},
			toShowPath(id) {
				if (!id) {
					this.toShowSetting()
					return
				}
				if (!uni.getStorageSync("ConfigHttpIP")) {
					this.toShowSetting()
					return
				}

				var sortFilter = {};
				var filters = [];
				filters.push({
					FieldName: 'DashboardID',
					FieldValues: [id],
					Operator: 'Equals'
				});
				sortFilter.FilterConditions = filters;
				this.$http
					.post('/Api/Dashboard/getList', JSON.stringify(sortFilter))
					.then(res => {
						if (this.$isApiSuccess(res)) {
							let result = this.$getApiData(res).Collection
							let url;
							if (result.length > 0) {
								url = "/pages/reportForm/showBoard?id=" + id
							} else {
								url = "/pages/reportForm/configBoard?id=" + id
							}
							uni.navigateTo({
								url: url
							})
						} else {
							this.type = "error";
							this.message = this.$errorMsg(this.$getApiBody(res))
							this.$refs.popup.open()
						}
					})
			},
			toPath(path, item) {
				if (!uni.getStorageSync("ConfigHttpIP")) {
					this.toShowSetting()
					return
				}
				if (!path) {
					return
				}
				let url = path + "?id=" + item.DashboardID
				uni.navigateTo({
					url: url
				})
				this.showSetting = false
			},
			toShowSetting() {
				this.showSetting = true
				this.formData = {
					AndonType: uni.getStorageSync("AndonType") ? uni.getStorageSync("AndonType") : "1",
					ConfigHttpIP: uni.getStorageSync("ConfigHttpIP") ? uni.getStorageSync("ConfigHttpIP") : "",
				}
			},
			blurConfigHttpIP() {
				// if (!this.formData.WebsocketIP && this.formData.ConfigHttpIP) {
				// 	this.formData.WebsocketIP = this.formData.ConfigHttpIP
				// }
			},
			sureSetting() {
				let doc = this

				if (!this.formData.ConfigHttpIP) {
					this.type = 'warn';
					this.message = this.$t('Notice.Access_IPAddress');
					this.$refs.popup.open();
					return
				}
				// if (!this.formData.HttpPort) {
				// 	this.type = 'warn';
				// 	this.message = this.$t('Notice.Access_Port');
				// 	this.$refs.popup.open();
				// 	return
				// }
				// if (!this.formData.WebsocketIP) {
				// 	this.type = 'warn';
				// 	this.message = this.$t('Notice.Access_IPAddress_');
				// 	this.$refs.popup.open();
				// 	return
				// }
				// if (!this.formData.WebsocketPort) {
				// 	this.type = 'warn';
				// 	this.message = this.$t('Notice.Access_Port_');
				// 	this.$refs.popup.open();
				// 	return
				// }
				// if (this.formData.ConfigHttpIP.split(".").length != 4) {
				// 	this.type = 'warn';
				// 	this.message = this.$t('Notice.Access_CorrectIPAddress');
				// 	this.$refs.popup.open();
				// 	return
				// }
				// if (this.formData.WebsocketIP.split(".").length != 4) {
				// 	this.type = 'warn';
				// 	this.message = this.$t('Notice.Access_CorrectIPAddress_');
				// 	this.$refs.popup.open();
				// 	return
				// }

				// uni.showLoading({
				// 	mask: true
				// })
				uni.setStorageSync("AndonType", doc.formData.AndonType);
				uni.setStorageSync("ConfigHttpIP", doc.formData.ConfigHttpIP);

				let defaultURL = doc.formData.ConfigHttpIP
				doc.$store.commit('setBaseURL', defaultURL)

				doc.login().then(r => {
					doc.showSetting = false
					doc.$nextTick(function() {
						doc.setSize()
					})
					doc.getOwner()
				}).catch(e => {
					doc.toShowSetting()
					uni.setStorageSync("ConfigHttpIP", "");
					doc.$store.commit('setBaseURL', "")
					doc.type = 'error';
					if (e) {
						doc.message = e
					} else {
						doc.message = doc.$t('Notice.Access_ConnectFail');
					}
					doc.$refs.popup.open();
				})
				// uni.request({
				// 	url: defaultURL + '/Api/orderNO/getList',
				// 	method: "POST",
				// 	data: "[]",
				// 	header: {},
				// 	success: (e) => {
				// 		uni.hideLoading()
				// 		if (e.data.success) {
				// 			uni.setStorageSync("ConfigHttpIP", doc.formData.ConfigHttpIP);
				// 			uni.setStorageSync("HttpPort", doc.formData.HttpPort);
				// 			uni.setStorageSync("WebsocketIP", doc.formData.WebsocketIP);
				// 			uni.setStorageSync("WebsocketPort", doc.formData.WebsocketPort);
				// 			doc.$store.commit('setBaseURL', defaultURL)
				// 			doc.showSetting = false
				// 		} else {
				// 			doc.type = 'error';
				// 			doc.message = "IP地址连接失败，请检查";
				// 			doc.$refs.popup.open();
				// 		}
				// 	},
				// 	fail: (res) => {
				// 		uni.hideLoading()
				// 		console.log("失败")
				// 		doc.type = 'error';
				// 		doc.message = "IP地址无效，请检查";
				// 		doc.$refs.popup.open();
				// 	}
				// })
			},

			login() {
				let self = this
				return new Promise((resolve, reject) => {
					this.$http.get('/Api/User/Login?userCode=scutum' + "&&password=" + hex_md5("4006998382")).then(
						res => {
							if (this.$isApiSuccess(res)) {
								// uni.showToast({
								// 	icon: "none",
								// 	title: "/Api/User/Login成功"
								// })
								let result0 = this.$getApiData(res)
								uni.setStorageSync("UserID", result0.UserID);
								uni.setStorageSync("UserCode", result0.UserCode);
								uni.setStorageSync("UserName", result0.UserName);
								uni.setStorageSync("Password", result0.Password);
								uni.setStorageSync('userNameRE', "scutum");
								uni.setStorageSync('userPwdRE', "4006998382");
								uni.setStorageSync("RoleName", result0.RoleName);
								uni.setStorageSync("token", result0.token);
								uni.setStorageSync("StaffID", result0.StaffID);
								Vue.prototype.$http.setConfig((config) => {
									/* config 为默认全局配置*/
									let objIMS = {
										// Identifier: result0
										// 	.UserCode, // 加请求头
										Authorization: "Bearer " +
											result0.token,
										TenantID: 0
									}
									config.header = Object.assign({},
										config.header, objIMS)

									return config
								})
								this.getLicense().then((res) => {
									resolve()
								}).catch(err => {
									uni.showModal({
										title: '提示',
										showCancel: false,
										content: err,
										success: function(res) {
											if (res.confirm) {
												self.$store.commit("clearLogin")
												uni.reLaunch({
													url: '/pages/index/index'
												})
											}
										}
									});

								})
							} else {
								this.type = "error";
								this.message = this.$errorMsg(this.$getApiBody(res))
								this.$refs.popup.open()
								reject()
							}
						}).catch(e => {
						reject()

					})

				})


			},
			moment1(val) {
				return val ? moment(val).format('YYYY-MM-DD') : ""
			},
			moment2(val) {
				return val ? moment(val).format('HH:mm') : ""
			},
			setSize() {
				let self = this
				uni.getSystemInfo({
					success: function(res) {
						self.mainMoveX = 1800
						self.xScaleIn = res.windowWidth / 3840
						self.yScaleIn = res.windowHeight / 2160
						self.option1.series[0].axisLabel.textStyle.fontSize = 50 * self.xScaleIn
						self.option1.series[2].axisLine.lineStyle.width = 7 * self.xScaleIn
						self.option1.series[0].pointer.width = 6 * self.xScaleIn
						self.option1.series[1].pointer.width = 6 * self.xScaleIn
						self.option1.series[2].pointer.width = 6 * self.xScaleIn
						self.shows = false
						self.$nextTick(function() {
							self.shows = true
							self.$nextTick(function() {
								self.setChart()
							})
						})
					}
				})
				this.loadData()
			},
			loadData() {},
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
				this.$http.post("/api/SystemSubtitle/GetList", JSON.stringify(sortFilter)).then(res => {
					if (this.$isApiSuccess(res)) {
						// uni.showToast({
						// 	icon: "none",
						// 	title: "/api/SystemSubtitle/GetList成功"
						// })
						let result = this.$getApiData(res).Collection
						this.SystemSubtitleList = result
						if (this.SystemSubtitleList.length > 1) {
							let arr = this.SystemSubtitleList.map(a => {
								return parseInt(a.SubtitleCyclicFrequency)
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
						}, item.SubtitleCyclicFrequency * 1000)
					}
				})
				if (timeSubtitleOut) {
					clearTimeout(timeSubtitleOut)
				}
				timeSubtitleOut = setTimeout(() => {
					this.setSubtitle(total)
				}, total * 1000)
			},
			getLicense() {
				return new Promise((resolve, reject) => {
					// let url = '/api/system/checkLicense'
					let url = '/api/System/GetLicenseInfo'
					this.$http
						.post(url)
						.then(res => {
							if (this.$isApiSuccess(res)) {
								let result = this.$getApiData(res)
								if (result) {
									if (moment().format("YYYY-MM-DD") > moment(result.EndDate).format("YYYY-MM-DD")) {
										reject("授权已过期")
									} else {
										resolve(true)
										this.timerGetLicense()
									}
								} else {
									reject("暂无授权")
								}
							} else {
								reject(this.$errorMsg(this.$getApiBody(res)))
							}
						})
						.catch(err => {
							reject("访问地址连接失败，请检查")
						});
				})
			},
			timerGetLicense() {
				let self = this
				if (timerLicense) {
					clearTimeout(timerLicense)
				}
				timerLicense = setTimeout(() => {
					this.getLicense().then((res) => {}).catch(err => {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: err,
							success: function(res) {
								if (res.confirm) {
									self.$store.commit("clearLogin")
									uni.reLaunch({
										url: '/pages/index/index'
									})
								}
							}
						});

					})
				}, 12 * 60 * 60 * 1000) //每隔12小时获取授权
			}
		}
	}
</script>
<style>
</style>
<style lang="less" scoped>
	// 看板的每一块的间隔
	@marginWidth: 40px;

	.board-out {
		background-color: #151936;
	}

	.board-lang {
		position: absolute;
		top: 80px;
		right: 80px;
		cursor: pointer;
		z-index: 1;
	}

	.board-lang .hp-iconfont,
	.close_ {
		border: 5px solid rgba(255, 255, 255, 0);
	}

	.board-lang .hp-iconfont:focus,
	.close_:focus,
	.radio:focus,
	.radio-btn:focus {
		border: 5px solid #fff !important;
	}

	.board-lang .hp-iconfont {
		font-size: 80px;
		color: #ffffff;
	}

	.board-content1 {
		position: absolute;
		width: 100%;
		top: 0;
		bottom: 0px;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: center;

		.content1-1,
		.content1-2,
		.content1-3 {
			position: relative;
			width: calc(660px);
			height: calc(1040px);
			margin: 0 20px;
			border: 10px solid #112049;
			box-sizing: border-box;
			color: #fff;
		}

		.content1-1,
		.content1-2 {
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			cursor: pointer;

			.hp-iconfont {
				font-size: 190px;
				padding-top: 296px;

			}

			.content1-text {
				font-size: 56px;
				width: 100%;
				text-align: center;
				padding-bottom: 50px;
			}

		}

		.content1-2[current='1'],
		.content1-1[current='1'],
		.content1-2:hover,
		.content1-2:focus,
		.content1-2:active,
		.content1-1:hover,
		.content1-1:focus,
		.content1-1:active {
			background-image: url(../../common/images/home2.png);
			border-image: linear-gradient(to bottom, #387DF3, #B4D0FF) 10;
			background-repeat: no-repeat;
			background-size: cover;
			background-position: center;
		}

		.chart1 {
			position: relative;
			width: 100%;
			height: 700px;
		}

		.content1-3 {
			width: 660px;
			height: 1040px;
			border: none;
			display: block;
			justify-content: space-between;
			margin: 0;

		}

		.content1-3-item {
			position: relative;
			display: flex;
			flex-wrap: wrap;
			justify-content: center;
			float: left;
			width: calc(660px);
			height: 500px;
			border: 10px solid #112049;
			box-sizing: border-box;
			cursor: pointer;

			.hp-iconfont {
				font-size: 130px;
				padding-top: 130px;

			}

			.content1-text {
				font-size: 56px;
				width: 100%;
				text-align: center;
				padding-bottom: 50px;
			}

			&[current="1"],
			&:hover,
			&:focus,
			&:active {
				background-image: url(../../common/images/home3.png);
				background-repeat: no-repeat;
				background-size: cover;
				background-position: center;
				border-image: linear-gradient(to bottom, #387DF3, #B4D0FF) 10;
			}
		}
	}

	.bottom-logo {
		position: absolute;
		top: 80px;
		left: 80px;
		z-index: 1;
		margin-left: 134px;
		// width: 346px;
		height: 158px;
		// background-color: #ffffff;
		border-radius: 16px;
		overflow: hidden;
		// background-image: url(../../common/images/home4.png);
		color: #fff;
		// padding: 10px;
		// width:194px;
		// height: 60px;
		// background-image: url(../../common/images/logoYDH.png);
		background-repeat: no-repeat;
		background-size: cover;
		background-position: center;
	}

	.bottom-logo-in {
		height: 100%;
		width: 100%;
		z-index: 1
	}

	.board-content2 {
		position: absolute;
		display: flex;
		align-items: center;
		width: 100%;
		left: 0;
		bottom: 0;
		height: 328px;
		background-color: #02111A;
		border-top: 12px solid #112049;
		box-sizing: border-box;

		.bottom-logo {
			margin-left: 134px;
			width: 346px;
			height: 158px;
			// background-image: url(../../common/images/home4.png);
			color: #fff;
			// width:194px;
			// height: 60px;
			// background-image: url(../../common/images/logoYDH.png);
			background-repeat: no-repeat;
			background-size: cover;
			background-position: center;
		}

		.board-content2-2 {
			position: absolute;
			left: 480px;
			right: 0;
			top: 0;
			bottom: 0;
			display: flex;
			align-items: center;
			justify-content: space-around;
		}

		.bottom-item {
			position: relative;
			cursor: pointer;
			width: 376px;
			height: 100%;
			font-size: 56px;
			color: #fff;
			display: flex;
			align-items: center;
			justify-content: center;

			&:hover .bottom-item-back {
				display: block;
			}
		}

		.bottom-item[current='1'] .bottom-item-back {
			display: block;
		}

		.bottom-item-back {
			display: none;
			position: absolute;
			width: 376px;
			height: 100%;
			z-index: 1;
			background-image: url(../../common/images/home1.png);
			background-position: center -6px;
			background-repeat: no-repeat;
			background-size: 349px;
			overflow: hidden;
		}
	}

	.setting {
		position: absolute;
		right: 0;
		bottom: 0;
		width: 104px;
		height: 104px;
		line-height: 104px;
		background-color: #383F48;
		border-radius: 20px;
		text-align: center;

		.hp-iconfont {
			font-size: 50px;
			color: #FFFFFF;
		}
	}

	.settingContainer {
		position: fixed;
		width: 100%;
		height: 100%;
		top: 0;
		left: 0;
		background-color: rgba(0, 0, 0, 0.5);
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
		overflow: hidden;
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
		align-items: center;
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
		margin-left: 40px;
	}

	.setting-input /deep/.uni-input-input {
		padding-left: 20px;
		box-sizing: border-box;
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

	.hp-icon-guanbi1:focus {
		border: 5px solid rgba(255, 255, 255, 0.5);
	}

	.setting-btn:nth-last-child(1) {
		margin-right: 0;
	}

	.setting-line {
		position: relative;
		width: 100%;
		height: 2px;
		margin: 80px auto;

		&::after {
			position: absolute;
			left: 0;
			right: 0;
			content: "";
			height: 100%;
			top: 0;
			background-color: rgba(255, 255, 255, 0.2);
		}
	}

	.card-set-container {
		position: relative;
		width: 100%;
		display: flex;
		justify-content: left;
		flex-wrap: wrap;
	}

	.card-set-name {
		width: 550px;
		height: 316px;
		box-sizing: border-box;
		padding: 0px 0 0 330px;
		font-size: 80px;
		font-weight: bold;
		background-color: #626689;
		color: rgba(255, 255, 255, 0.3);
		margin-bottom: 68px;
		display: flex;
		align-items: center;
	}

	.card-set-name:hover,
	.card-set-name:focus {
		background-color: #8085B1;
		color: #fff;
	}

	.card-set-name:nth-child(odd) {
		margin-right: 60px;
	}

	.uni-noticebar {
		height: 100%;
		padding: unset;
	}

	/deep/.uni-noticebar__content-text {
		font-size: 64px;
		height: 100%;
		line-height: 160px;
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

	.active-btn-icon {
		display: inline-block;
		background-color: inherit;
		line-height: 1;
	}

	.active-btn-icon:before,
	.active-btn-icon:after {
		height: auto;
		line-height: 1;
	}
</style>