import Vue from 'vue'
import App from './App'
import Request from '@/js_sdk/luch-request/index.js' // 接口请求
import uniPopup from '@/js_sdk/uni-popup/uni-popup.vue'
import uniPopupMessage from '@/js_sdk/uni-popup/uni-popup-message.vue'
import i18n from './common/lang/index'
import headerBoard from '@/pages/boardPages/headerBoard.vue'
import swiperNotice from '@/components/swiperNotice.vue'
import moment from './common/js/moment.js'
import {
		errorMsg, getApiBody, isApiSuccess, getApiData,
	getPathByFile, getPathByServerPath, getRandomInRange,
	getDaysBetween, groupArr, getRandomColor, safeFormatNumber} from "@/common/js/tools.js";
Vue.component('uniPopup', uniPopup)
Vue.component('uniPopupMessage', uniPopupMessage)
Vue.component('headerBoard', headerBoard)
Vue.component('swiperNotice', swiperNotice)
import store from './store/index.js'
Vue.prototype.$store = store;
Vue.config.productionTip = false
Vue.prototype.$http = new Request();
Vue.prototype.$httpS = new Request()
Vue.prototype.$httpCloud = new Request();
Vue.prototype._i18n = i18n
Vue.prototype.$errorMsg = errorMsg
Vue.prototype.$getApiBody = getApiBody
Vue.prototype.$isApiSuccess = isApiSuccess
Vue.prototype.$getApiData = getApiData
Vue.prototype.$getPathByFile = getPathByFile
Vue.prototype.$getRandomInRange = getRandomInRange
Vue.prototype.$getDaysBetween = getDaysBetween
Vue.prototype.$groupArr = groupArr
Vue.prototype.$getPathByServerPath = getPathByServerPath 
Vue.prototype.$getRandomColor = getRandomColor
Vue.prototype.$safeFormatNumber = safeFormatNumber
Vue.prototype.$moment = moment
// 取服务器当前时间；失败回退本机时间（YYYY-MM-DD HH:mm:ss）
Vue.prototype.$fetchServerNow = function () {
	const fallback = () => this.$moment().format('YYYY-MM-DD HH:mm:ss')
	return this.$http.post('/api/Server/GetNow').then(res => {
		if (this.$isApiSuccess(res)) {
			const data = this.$getApiData(res)
			if (data != null && data !== '') {
				const formatted = this.$moment(data).format('YYYY-MM-DD HH:mm:ss')
				if (formatted && formatted !== 'Invalid date') {
					return formatted
				}
			}
		}
		return fallback()
	}).catch(() => fallback())
}
// 获取manifest.json文件里的版本号.
//#ifdef APP-PLUS
//#endif
// let defaultURL='http://192.168.124.18:10086' //默认的接口地址
 // let defaultURL='http://119.3.155.50:10086' //默认的接口地址
var UserCode = uni.getStorageSync('UserCode')
var token = uni.getStorageSync('token')
// uni.setStorageSync("ConfigHttpIP", 'http://192.168.2.245:10086')
let defaultURL;
if (uni.getStorageSync("ConfigHttpIP")) {
	defaultURL = uni.getStorageSync('ConfigHttpIP') 
} 

store.commit('setBaseURL', defaultURL)
Vue.prototype.$onLaunched = new Promise(resolve => {
	Vue.prototype.$isResolve = resolve
})

Vue.prototype.$httpS.setConfig((config) => {//接口
	/* config 为默认全局配置*/
	let objIMS = {
		Identifier: UserCode, // 加请求头
		Authorization: "Bearer " + token
	}
	config.header = Object.assign({}, config.header, objIMS)
	config.baseURL =defaultURL
	return config
})

import {
	interceptors
} from "@/js_sdk/luch-request/core/interceptors.js"
interceptors()
App.mpType = 'app'

const app = new Vue({
	i18n,
	...App,
	// render: h => h(test)
})
app.$mount()