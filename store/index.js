//引用Vuex
import Vue from 'vue'
import Vuex from 'vuex'
import Request from '@/js_sdk/luch-request/index.js' // 接口请求
import {
	hex_md5
} from '../common/js/md5.js';
Vue.use(Vuex)
let safeAreaInsets_bottom = 0
let screenWidth = 0
let screenHeight = 0
let safeArea_height = 0
let pixelRatio = 1
let safeAreaTop = 0
let sysStatusBar = 0
let sysCustomBar = 0
let timer
let timer2
let times = 0
let times2 = 0
const that = this
let signalURL;
if (uni.getStorageSync("WebsocketPort")) {
	signalURL = uni.getStorageSync('HttpType') + "://" + uni.getStorageSync("WebsocketIP") + ":" + uni.getStorageSync(
		"WebsocketPort")
} else if (uni.getStorageSync("WebsocketIP")) {
	signalURL = uni.getStorageSync('HttpType') + "://" + uni.getStorageSync("WebsocketIP")
}
//实例store对象
const store = new Vuex.Store({
	state: {
		addressURL: "", //调用的后台接口
		hotVersion: "",
		WgtUrl: "",
		sysStatusBar: sysStatusBar,
		sysCustomBar: sysCustomBar,
		safeAreaInsets_bottom: safeAreaInsets_bottom, //移动端安全区域底部的空白距离
		screenWidth: screenWidth,
		screenHeight: screenHeight,
		safeArea_height: safeArea_height,
		pixelRatio: pixelRatio,
		safeAreaTop: safeAreaTop,
		ImageUploadUrl: "http://ims.zhusu.cloud",
		baseURL: "",
		version: "", //版本号
		centerUrl: "", //中间接口
		firstLoadVersion: true,
		firstInTabPage: true, //首次打开app
		signalURL: signalURL,
		OwnerCode: uni.getStorageSync('OwnerCode') ? uni.getStorageSync('OwnerCode') : "", //所有者编码
		// SystemSettingArgs: uni.getStorageSync('SystemSettingArgs') ? uni.getStorageSync('SystemSettingArgs') : {}, //系统设置项	SheDingParentID: uni.getStorageSync('OwnerCode') == "QianHong" ? 10000 : "Setting", //设定点位参数
		SheDingParentID: uni.getStorageSync('OwnerCode') == "QianHong" ? 10000 : "Setting", //设定点位参数
		GuanJianParentID: uni.getStorageSync('OwnerCode') == "QianHong" ? 30000 : "Summary", //关键点位参数(概览)
		BaoJingParentID: uni.getStorageSync('OwnerCode') == "QianHong" ? 40000 : "Alarming", //报警点位参数
		BaoJingParamTypeId: "40000000", //报警点位参数
		GongYiParentID: uni.getStorageSync('OwnerCode') == "QianHong" ? 20000 : "Process", //工艺点位参数
		TongJiParentID: uni.getStorageSync('OwnerCode') == "QianHong" ? "" : "Statistics", //统计点位参数 生产
		NengHaoParentID: "Energy", //能耗点位参数 
		IsTest: true, //测试数据
		defaultPort: "10086", //默认端口号,
		ComsumptionType: uni.getStorageSync('ComsumptionType') ? uni.getStorageSync('ComsumptionType') : 1,
		EnergyType: uni.getStorageSync('EnergyType') ? uni.getStorageSync('EnergyType') : 0,
		barBackDark: "#47476b", //深色模式下的背景色,
		barBackLight: "#e1e4ef", //浅色模式下的背景色
		currentSkin:uni.getStorageSync('currentSkin')?uni.getStorageSync('currentSkin'):2,//1 深色 ；2 浅色;默认浅色
		getTextColor:uni.getStorageSync('currentSkin')==1?'#8fa0b5':'#42567e',//1 深色 ；2 浅色;默认浅色
		getLineColor:uni.getStorageSync('currentSkin')==1?'#26354c':'#e8e9eb',//1 深色 ；2 浅色;默认浅色,
		xAxisLabelSize:13,//图表横坐标文字大小
		yAxisLabelSize:13,//图表纵坐标文字大小
		PeriodTime:60000,//定时刷新kpi曲线图数据的频率
		dailyTime:60000,//定时刷新kpi数据的频率
		EqTime:60000,//定时刷新设备数据的频率
		AlarmTime:60000,//定时刷新报警和安灯的频率
		WorkOrderTime:60000,//定时刷新工单频率
		currentVersion:"1.2.0914"
	},
	mutations: {
		onLaunchSuccess() {
			Vue.prototype.$isResolve()
		},
		setCurrentSkin(state, data){
			state.currentSkin = data
			state.getTextColor=uni.getStorageSync('currentSkin')==1?'#8fa0b5':'#42567e'
			state.getLineColor=uni.getStorageSync('currentSkin')==1?'#26354c':'#e8e9eb'
		},
		setURL(state, data) { //配置接口地址
			uni.setStorageSync("addressURL", data);
			state.addressURL = data
			Vue.prototype.$http.setConfig((config) => {
				/* config 为默认全局配置*/
				let objIMS = {
					Identifier: uni.getStorageSync('UserCode'), // 加请求头
					Authorization: "Bearer " + uni.getStorageSync('token')
				}
				config.baseURL = data
				config.header = Object.assign({}, config.header, objIMS)
				return config
			})
		},
		//热更新地址
		setWgtUrl: (state, WgtUrl) => {
			state.WgtUrl = WgtUrl
		},
		//热更新版本
		setHotVersion: (state, version) => {
			state.hotVersion = version
		},
		//OwnerCode
		setOwnerCode: (state, data) => {
			state.OwnerCode = data
			uni.setStorageSync("OwnerCode", data);
		},
		getSysInfo() {
			uni.getSystemInfo({
				success: function(res) {
					let statusBar = 0
					let customBar = 0

					// #ifdef MP
					statusBar = res.statusBarHeight
					customBar = res.statusBarHeight + 45
					if (res.platform === 'android') {
						customBar = res.statusBarHeight + 50
					}
					// #endif

					// #ifdef MP-WEIXIN
					statusBar = res.statusBarHeight
					// @ts-ignore
					const custom = wx.getMenuButtonBoundingClientRect()
					customBar = custom.bottom + custom.top - res.statusBarHeight
					// #endif

					// #ifdef MP-ALIPAY
					statusBar = res.statusBarHeight
					customBar = res.statusBarHeight + res.titleBarHeight
					// #endif

					// #ifdef APP-PLUS
					statusBar = res.statusBarHeight
					customBar = res.statusBarHeight + 45
					// #endif

					// #ifdef H5
					statusBar = 0
					customBar = res.statusBarHeight + 44
					// #endif
					safeAreaInsets_bottom = res.safeAreaInsets.bottom ? res.safeAreaInsets.bottom :
						0,
						screenWidth = res.screenWidth
					screenHeight = res.screenHeight
					safeArea_height = res.safeArea.height
					pixelRatio = res.pixelRatio
					safeAreaTop = res.safeArea.top
					sysStatusBar = statusBar //状态栏高度
					sysCustomBar = customBar //状态栏高度+ 导航栏高度
					Vue.prototype.$store.state.safeAreaInsets_bottom = safeAreaInsets_bottom
					Vue.prototype.$store.state.screenWidth = screenWidth
					Vue.prototype.$store.state.screenHeight = screenHeight
					Vue.prototype.$store.state.safeArea_height = safeArea_height
					Vue.prototype.$store.state.pixelRatio = pixelRatio
					Vue.prototype.$store.state.safeAreaTop = safeAreaTop
					Vue.prototype.$store.state.sysStatusBar = sysStatusBar
					Vue.prototype.$store.state.sysCustomBar = sysCustomBar
				}
			});
		},
		resetVersionLoad: (state, value) => {
			state.firstLoadVersion = value
		},
		//重新获取系统信息
		resetSystemInfo: (state) => {
			uni.getSystemInfo({
				success: function(res) {
					state.safeAreaInsets_bottom = res.safeAreaInsets.bottom ? res.safeAreaInsets
						.bottom : 0,
						state.screenWidth = res.screenWidth
					state.safeArea_height = res.safeArea.height
					state.pixelRatio = res.pixelRatio
					state.safeAreaTop = res.safeArea.top
				}
			});
		},
		//接口地址
		setBaseURL: (state, baseURL) => {
			state.baseURL = baseURL
			Vue.prototype.$http.setConfig((config) => {
				config.baseURL = baseURL
				return config
			})
		},
		//系统设置项
		// setSystemSetting(state, data) {
		// 	state.SystemSettingArgs = data
		// 	uni.setStorageSync('SystemSettingArgs', data)
		// },
		//版本
		setVersion: (state, version) => {
			state.version = version
		},
		//中间接口
		setCenterUrl: (state, centerUrl) => {
			state.centerUrl = centerUrl
		},

		setComsumptionType: (state, data) => {
			state.ComsumptionType = data
			uni.setStorageSync("ComsumptionType", data)
		},
		setEnergyType: (state, data) => {
			state.EnergyType = data
			uni.setStorageSync("EnergyType", data)
		},
		//退出登录的时候清空用户信息
		clearLogin() {
			uni.setStorageSync("UserID", null);
			uni.setStorageSync("UserCode", null);
		},
	},
	actions: {
		//登录，先登录cloud再登录ims
		login(context, account) {
			let self = this
			let accountCode = account[0]
			let accoundPassword = account[1]
			return new Promise(function(resolve, reject) {
				uni.request({
					url: Vue.prototype.$http.config.baseURL + '/Api/SystemMgmt/Login',
					method: "GET",
					data: {
						userCode: accountCode,
						password: hex_md5(accoundPassword)
					},
					header: {
						// Identifier: accountCode,
					},
					success: (e0) => {
						if (e0 && Vue.prototype.$isApiSuccess(e0)) {
							let result0 = Vue.prototype.$getApiData(e0)
							uni.setStorageSync("UserID", result0.UserID);
							uni.setStorageSync("UserCode", result0.UserCode);
							uni.setStorageSync("UserName", result0.UserName);
							uni.setStorageSync("Password", result0.Password);
							uni.setStorageSync('userNameRE', accountCode);
							uni.setStorageSync('userPwdRE', accoundPassword);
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
							context.dispatch("getOwner").then((res) => {
								// context.dispatch("getSystemSetting")
								resolve()
							})

							// resolve()
						} else {
							Vue.prototype.$store.commit("clearLogin")
							reject(Vue.prototype.$getApiBody(e0))
						}
					},
					fail: (res) => {
						Vue.prototype.$store.commit("clearLogin")
						reject(Vue.prototype.$t('Notice.Login_Fail'))
					}
				})

			})
		},

		//获取授权
		getLicense(context) { //获取按钮权限
			return new Promise((resolve, reject) => {
				Vue.prototype.$http
					.post('/api/system/getLicenseInfo')
					.then(res => {
						if (Vue.prototype.$isApiSuccess(res)) {
							var result = Vue.prototype.$getApiData(res);
							if (result && result.LicenseID) {
								resolve()
							} else {
								reject(Vue.prototype.$t("Message.NOLicense"))
							}
						} else {
							reject(Vue.prototype.$errorMsg(Vue.prototype.$getApiBody(res)))
						}
					})
					.catch(err => {
						// console.log(err)
					});
			})

		},
		//获取owner信息
		getOwner() {
			return new Promise((resolve, reject) => {
				Vue.prototype.$http
					.get('/Api/FactoryModel/GetEnterprise', {})
					.then(res => {
						if (Vue.prototype.$isApiSuccess(res)) {
							var result = Vue.prototype.$getApiData(res) || {
								EnterpriseCode: ""
							};
							Vue.prototype.$store.commit("setOwnerCode", result.EnterpriseCode)
							resolve(result.EnterpriseCode)
						} else {
							reject(Vue.prototype.$errorMsg(Vue.prototype.$getApiBody(res)))
						}
					})
					.catch(err => {
						reject()
						// console.log(err)
					});
			})
		},
		//获取系统设置项
		// getSystemSetting() {
		// 	Vue.prototype.$http
		// 		.get('/Api/SystemSetting/getNamingArgs')
		// 		.then(res => {
		// 			if (res.data.status == 200) {
		// 				var result = JSON.parse(res.data.data);
		// 				Vue.prototype.$store.commit("setSystemSetting", result)
		// 			}
		// 		})
		// 		.catch(err => {
		// 			// console.log(err)
		// 		});
		// },
	}
})

//导出store对象
export default store