<script>
	import Vue from 'vue'
	import {
		hex_md5
	} from 'common/js/md5.js'
	export default {
		onLaunch: function() {
			Vue.prototype.$store.commit("onLaunchSuccess") //同意授权之后才调接口。每次打开app自动走一遍登录
			if(uni.getStorageSync('policy')){
				Vue.prototype.$store.commit("getSysInfo") //同意授权之后才获取设备信息
			}
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */ 
	/* @import './common/css/iconfont.css'; */
	/* @import url("http://at.alicdn.com/t/font_2185036_vut5mjqdm9g.css"); */
	/* @import url("http://at.alicdn.com/t/font_2570626_v27q0ukq4fj.css"); */
	@import './common/css/public.css';
	@import './common/css/board.less';
	@import '@/common/font/font_4185225/iconfont.css';
	@import '@/common/font/font_4812565/iconfont.css';
</style>
