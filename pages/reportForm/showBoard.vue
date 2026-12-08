<template>
	<view class="board-out-config"
		:style="{width: '3840px',height: '2160px',transform: 'scale('+xScaleIn +','+yScaleIn +')','transform-origin': '0px 0px'}">
		<view class="board-out-line"></view>
		<view class='settingContainer' :style="{zIndex:2}" v-if="!showPopDownLoad&&!showPop0">
			<view class='setting-in'>
				<view tabindex='0' @click style="width: 0; height: 0; position: absolute; opacity: 0;">
					<!-- 这是一个隐形的焦点陷阱 -->
				</view>
				<view tabindex='0'
					style="position: absolute;z-index: 1;top:20px;left:20px;color: #81abea;font-size: 34px;text-decoration: underline;"
					@click="toGetVersion"> <i style="font-size: 32px;" class="scutumfont scutum-xitongguanli"></i> 程式更新
				</view>
				<view class="setting-in-border">
					<view class='setting-title'>{{$t('Message.Access_Service')}}</view>
					<view class='setting-input-container'>
						<view style="width: 140px;"
							:class="$i18n.locale=='en'?'setting-input-name1':'setting-input-name'">
							{{$t('Message.Access_IPAddress')}}
						</view>
						<input type="text" v-model="formData.ConfigHttpIP" placeholder="" class='setting-input'
							@blur="changeIp" />
					</view>
					<view class="error-msg" v-if="showError">IP错误或网络异常</view>
					<view class='setting-input-container'>
						<view style="width: 140px;"
							:class="$i18n.locale=='en'?'setting-input-name1':'setting-input-name'">
							展示看板
						</view>
						<view class="radio-http ">
							<radio-group>
								<label class="radio" tabindex="0" @click="radioChange2('plan')">
									<radio class="radio-btn" value="plan" :checked="formData.PageType == 'plan'"
										tabindex="0" />
									<!-- 1-1F-P001 -->
									<span style="margin-left:34px">计划看板 </span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('quality')">
									<radio class="radio-btn" value="quality" :checked="formData.PageType == 'quality'"
										tabindex="0" /><span style="margin-left:34px">质量看板</span>
								</label>
								<!-- 旧版/新版总览左右并排，降低高度避免电视端滚动 -->
								<view class="radio-overview-cols">
									<view class="radio-overview-col">
										<view class='radio-name1'>总览看板：</view>
										<label class="radio" tabindex="0" @click="radioChange2('ChongYaWuJinTotal')">
											<radio class="radio-btn" value="ChongYaWuJinTotal"
												:checked="formData.PageType == 'ChongYaWuJinTotal'" tabindex="0" /><span
												style="margin-left:34px">冲压五金加工总览</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ZhuSuTotal')">
											<radio class="radio-btn" value="ZhuSuTotal"
												:checked="formData.PageType == 'ZhuSuTotal'" tabindex="0" /><span
												style="margin-left:34px">注塑总览</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ZiDongTotal')">
											<radio class="radio-btn" value="ZiDongTotal"
												:checked="formData.PageType == 'ZiDongTotal'" tabindex="0" /><span
												style="margin-left:34px">自动组装总览</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ShouGongZiDongTotal')">
											<radio class="radio-btn" value="ShouGongZiDongTotal"
												:checked="formData.PageType == 'ShouGongZiDongTotal'" tabindex="0" /><span
												style="margin-left:34px">手工自动总览</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ShouGongTotal')">
											<radio class="radio-btn" value="ShouGongTotal"
												:checked="formData.PageType == 'ShouGongTotal'" tabindex="0" /><span
												style="margin-left:34px">手工线总览</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('KaiGuanTotal')">
											<radio class="radio-btn" value="KaiGuanTotal"
												:checked="formData.PageType == 'KaiGuanTotal'" tabindex="0" /><span
												style="margin-left:34px">开关总览</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('GuiDaoTotal')">
											<radio class="radio-btn" value="GuiDaoTotal"
												:checked="formData.PageType == 'GuiDaoTotal'" tabindex="0" /><span
												style="margin-left:34px">轨道总览</span>
										</label>
									</view>
									<view class="radio-overview-col">
										<view class='radio-name1'>总览看板(新版)：</view>
										<label class="radio" tabindex="0" @click="radioChange2('ChongYaWuJinTotalV2')">
											<radio class="radio-btn" value="ChongYaWuJinTotalV2"
												:checked="formData.PageType == 'ChongYaWuJinTotalV2'" tabindex="0" /><span
												style="margin-left:34px">冲压五金加工总览(新)</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ZhuSuTotalV2')">
											<radio class="radio-btn" value="ZhuSuTotalV2"
												:checked="formData.PageType == 'ZhuSuTotalV2'" tabindex="0" /><span
												style="margin-left:34px">注塑总览(新)</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ZiDongTotalV2')">
											<radio class="radio-btn" value="ZiDongTotalV2"
												:checked="formData.PageType == 'ZiDongTotalV2'" tabindex="0" /><span
												style="margin-left:34px">自动组装总览(新)</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ShouGongZiDongTotalV2')">
											<radio class="radio-btn" value="ShouGongZiDongTotalV2"
												:checked="formData.PageType == 'ShouGongZiDongTotalV2'" tabindex="0" /><span
												style="margin-left:34px">手工自动总览(新)</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('ShouGongTotalV2')">
											<radio class="radio-btn" value="ShouGongTotalV2"
												:checked="formData.PageType == 'ShouGongTotalV2'" tabindex="0" /><span
												style="margin-left:34px">手工线总览(新)</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('KaiGuanTotalV2')">
											<radio class="radio-btn" value="KaiGuanTotalV2"
												:checked="formData.PageType == 'KaiGuanTotalV2'" tabindex="0" /><span
												style="margin-left:34px">开关总览(新)</span>
										</label>
										<label class="radio" tabindex="0" @click="radioChange2('GuiDaoTotalV2')">
											<radio class="radio-btn" value="GuiDaoTotalV2"
												:checked="formData.PageType == 'GuiDaoTotalV2'" tabindex="0" /><span
												style="margin-left:34px">轨道总览(新)</span>
										</label>
									</view>
								</view>
								<view class='radio-name1'>详情看板：</view>
								<label class="radio" tabindex="0" @click="radioChange2('ChongYaDevice')">
									<radio class="radio-btn" value="ChongYaDevice"
										:checked="formData.PageType == 'ChongYaDevice'" tabindex="0" /><span
										style="margin-left:34px">冲压详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('GongYaDevice')">
									<radio class="radio-btn" value="GongYaDevice"
										:checked="formData.PageType == 'GongYaDevice'" tabindex="0" /><span
										style="margin-left:34px">五金加工详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('GongYaChongYaDevice')">
									<radio class="radio-btn" value="GongYaChongYaDevice"
										:checked="formData.PageType == 'GongYaChongYaDevice'" tabindex="0" /><span
										style="margin-left:34px">冲压五金加工详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('ZhuSuDevice')">
									<radio class="radio-btn" value="ZhuSuDevice"
										:checked="formData.PageType == 'ZhuSuDevice'" tabindex="0" /><span
										style="margin-left:34px">注塑详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('ZiDongDevice')">
									<radio class="radio-btn" value="ZiDongDevice"
										:checked="formData.PageType == 'ZiDongDevice'" tabindex="0" /><span
										style="margin-left:34px">自动组装详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('ShouGongZiDongProduct')">
									<radio class="radio-btn" value="ShouGongZiDongProduct"
										:checked="formData.PageType == 'ShouGongZiDongProduct'" tabindex="0" /><span
										style="margin-left:34px">手工自动详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('ShouGongProduct')">
									<radio class="radio-btn" value="ShouGongProduct"
										:checked="formData.PageType == 'ShouGongProduct'" tabindex="0" /><span
										style="margin-left:34px">手工线详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('KaiGuanProduct')">
									<radio class="radio-btn" value="KaiGuanProduct"
										:checked="formData.PageType == 'KaiGuanProduct'" tabindex="0" /><span
										style="margin-left:34px">开关详情</span>
								</label>
								<label class="radio" tabindex="0" @click="radioChange2('GuiDaoProduct')">
									<radio class="radio-btn" value="GuiDaoProduct"
										:checked="formData.PageType == 'GuiDaoProduct'" tabindex="0" /><span
										style="margin-left:34px">轨道详情</span>
								</label>

							</radio-group>
						</view>
					</view>
					<!-- <view class='setting-btn-container' style="padding-left: 196px;">
						<view class='setting-btn active-btn' style='background-color: #EBBB8D;color: #000;' tabindex="0"
							@click='sureSetting'>{{$t('Message.Operator_Confirm')}}</view>
					</view> -->
					<view class="radio-name1" style="padding-left: 308px;margin-top: 100px;font-size: 38px;">
						版本号：v{{currentVersion}}
					</view>
				</view>
			</view>
		</view>
		<view class="tip-pop" v-show="showPopDownLoad">
			<view class='tip-content'>
				<view style="width: 600px;">
					<progress :percent="percentNum" stroke-width="35" state='green' :show-info="true" />
				</view>
				<view class='pop-text'>正在下载。下载并安装完成后，不要直接点击“打开”,请手动重启，以确保系统优化生效。</view>
				<view class='tip-btn' tabindex="0" @click="stopDownLoad">取消下载</view>
			</view>
		</view>
		<view class="tip-pop" v-show="showPop0">
			<view class='tip-content'>
				<view class='pop-text'>是否更新？</view>
				<view style="display: flex;">
					<button class='tip-btn' id="myDefaultBtn" tabindex="0" :trigger="focusSignal"
						:change:trigger="tv.focusTrigger" @click="downUpload">是</button>
					<button class='tip-btn' @click="cancelPop">否</button>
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
let dtask;
let timeoutTimer; // 超时定时器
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
      showPop0: false,
      showPopDownLoad: false,
      percentNum: 0,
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
      weekzh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六',],
      weeken: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',],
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
      AreaList: [],
      focusSignal: 0,
      currentVersion: ""
    }
  },
  props: ["xScale", "yScale"],
  onLoad(option) { },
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
      "http://192.168.76.113:10086"
	  // "http://prod-deca-api.scutum.cloud:9999"
    this.formData.PageType = uni.getStorageSync("PageType") ? uni.getStorageSync("PageType") : ""
    this.setSize()
    setTimeout(() => {
      this.focusSignal++; // 变量改变，触发底层的 RenderJS 执行
    }, 300);

    //#ifdef APP-PLUS
    this.fetchVersionJson().then((result) => {
      if (result == 1) {
        this.showPop0 = true
      }
    }).catch(e => {
      doc.type = 'error';
      doc.message = "获取服务器版本号失败"
      doc.$refs.popup.open();
    })

    // #endif
    //#ifndef APP-PLUS
    this.currentVersion = this.$store.state.currentVersion
    this.showPop0 = false
    if (uni.getStorageSync("ConfigHttpIP")) {
      this.login().then(() => { })
    } else {
      this.toShowSetting()
    }
    // #endif


    // #ifdef APP-PLUS
    plus.key.addEventListener("keydown", function (e) {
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
    // #ifdef APP-PLUS
    uni.setKeepScreenOn({
      keepScreenOn: true
    })
    // 也可再补一层（部分安卓机更稳）
    plus.device.setWakelock(true)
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
    // #ifdef APP-PLUS
    uni.setKeepScreenOn({ keepScreenOn: false })
    plus.device.setWakelock(false)
    // #endif
  },
  methods: {
    toGetVersion() {
      let doc = this
      //#ifdef APP-PLUS
      this.fetchVersionJson().then((result) => {
        if (result == 1) {
          this.showPop0 = true
        } else if (result == -1) {
          uni.showModal({
            title: '提示',
            content: '当前版本已经是最新版本，无需更新',
            showCancel: false
          })
        }

      }).catch(e => {
        doc.type = 'error';
        doc.message = "获取服务器版本号失败"
        doc.$refs.popup.open();
      })
      // #endif
    },
    fetchVersionJson() {
      return new Promise((resolve, reject) => {
        let url = uni.getStorageSync("ConfigHttpIP") + '/Pad/version_TV.json'
        uni.request({
          url: url + '?t_=' + Date.now(),
          method: 'GET',
          success: (res) => {
            const data = res && res.data
            if (data && typeof data === 'object') {
              plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
                let currentVersion = wgtinfo.version
                this.currentVersion = currentVersion
                let currentVersionCode = parseInt(String(wgtinfo.version ||
                  '').replace(/\./g, ''), 10) || 0
                let HotVersionNumber = data.HotVersionNumber
                if (HotVersionNumber >
                  currentVersionCode) { //当前版本不是最新，需要更新
                  resolve(1)
                } else {
                  resolve(-1)
                }
              })
            } else {
              reject()
            }
          },
          fail: () => reject()
        })
      })
    },
    cancelPop() {
      this.showPop0 = false
      if (uni.getStorageSync("ConfigHttpIP")) {
        this.login().then(() => { })
      } else {
        this.toShowSetting()
      }
    },
    radioChange2(value) {
      this.$set(this.formData, "PageType", value)
      this.sureSetting()
    },
    changeIp() {
      let doc = this
      let defaultURL = doc.formData.ConfigHttpIP
      doc.$store.commit('setBaseURL', defaultURL)
      uni.setStorageSync("ConfigHttpIP", defaultURL)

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
            if (this.$isApiSuccess(res)) {
              let result = this.$getApiData(res).Collection
              this.AreaList = result
              resolve()
            } else {
              this.type = "error";
              this.message = this.$errorMsg(this.$getApiBody(res))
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
          //冲压五金加工总览
          case "ChongYaWuJinTotal": //冲压五金加工
            url =
              "/pages/boardPages/OverviewBoard3?name=ChongYaWuJinTotal&&AreaCode=35110100,35110300";
            break;
          case "ZhuSuTotal":
            url = "/pages/boardPages/OverviewBoard3?name=ZhuSuTotal&&AreaCode=35110200";
            break;
          case "ZiDongTotal":
            url = "/pages/boardPages/OverviewBoard3?name=ZiDongTotal&&AreaCode=35110001";
            break;
          case "ShouGongZiDongTotal": //手工自动总览
            url = "/pages/boardPages/OverviewBoard3?name=ShouGongZiDongTotal&&AreaCode=35110001";
            break;
          case "ShouGongTotal": //手工总览
            url = "/pages/boardPages/OverviewBoard3?name=ShouGongTotal&&AreaCode=35110000";
            break;
          case "KaiGuanTotal":
            url = "/pages/boardPages/OverviewBoard3?name=KaiGuanTotal&&AreaCode=35110002";
            break;
          case "GuiDaoTotal":
            url = "/pages/boardPages/OverviewBoard3?name=GuiDaoTotal&AreaCode=35110004";
            break;
          //总览新版 → OverviewBoard4（name 去掉 V2，header 仍显示原总览名）
          case "ChongYaWuJinTotalV2":
            url =
              "/pages/boardPages/OverviewBoard4?name=ChongYaWuJinTotal&&AreaCode=35110100,35110300";
            break;
          case "ZhuSuTotalV2":
            url = "/pages/boardPages/OverviewBoard4?name=ZhuSuTotal&&AreaCode=35110200";
            break;
          case "ZiDongTotalV2":
            url = "/pages/boardPages/OverviewBoard4?name=ZiDongTotal&&AreaCode=35110001";
            break;
          case "ShouGongZiDongTotalV2":
            url = "/pages/boardPages/OverviewBoard4?name=ShouGongZiDongTotal&&AreaCode=35110001";
            break;
          case "ShouGongTotalV2":
            url = "/pages/boardPages/OverviewBoard4?name=ShouGongTotal&&AreaCode=35110000";
            break;
          case "KaiGuanTotalV2":
            url = "/pages/boardPages/OverviewBoard4?name=KaiGuanTotal&&AreaCode=35110002";
            break;
          case "GuiDaoTotalV2":
            url = "/pages/boardPages/OverviewBoard4?name=GuiDaoTotal&AreaCode=35110004";
            break;
          //详情-设备   
          case "ChongYaDevice":
            url = "/pages/boardPages/deviceBoard3?name=ChongYaDevice&AreaCode=35110100";
            break;
          case "GongYaDevice":
            url = "/pages/boardPages/deviceBoard3?name=GongYaDevice&AreaCode=35110300";
            break;
          case "GongYaChongYaDevice": ////冲压五金加工详情
            url =
              "/pages/boardPages/deviceBoard3?name=GongYaChongYaDevice&AreaCode=35110100,35110300";
            break;
          case "ZhuSuDevice":
            url = "/pages/boardPages/deviceBoard3?name=ZhuSuDevice&&AreaCode=35110200";
            break;
          //详情-生产    
          case "ZiDongDevice":
            url = "/pages/boardPages/deviceBoard3?name=ZiDongDevice&AreaCode=35110001";
            break;
          case "ShouGongZiDongProduct":
            url =
              "/pages/boardPages/productBoard2?name=ShouGongZiDongProduct&&AreaCode=35110001";
            break;
          case "ShouGongProduct":
            url =
              "/pages/boardPages/productBoard2?name=ShouGongProduct&&AreaCode=35110000";
            break;
          case "KaiGuanProduct":
            url = "/pages/boardPages/productBoard2?name=KaiGuanProduct&&AreaCode=35110002";
            break;
          case "GuiDaoProduct":
            url = "/pages/boardPages/productBoard2?name=GuiDaoProduct&AreaCode=35110004";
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
    // 下载并更新 APK 的主函数
    downUpload() {
      this.showPop0 = false
      // if (!this.formData.ConfigHttpIP) {
      // 	uni.showToast({
      // 		title: '请先配置IP地址',
      // 		icon: 'none'
      // 	});
      // 	return
      // }
      this.percentNum = 0
      // #ifdef APP-PLUS
      let doc = this
      // 1. 创建下载任务
      doc.showPopDownLoad = true
      let downUrl = "http://192.168.76.110/TV.apk"
      // let downUrl = "http://192.168.2.199:8081/static/TV.apk"
      let lastDownloadedSize = 0; // 记录上次下载的数据量
      let hasProgressed = false; // 是否有进度产生的标志
      clearTimeout(timeoutTimer);
      dtask = plus.downloader.createDownload(downUrl, {
        filename: "_doc/update/" + new Date().getTime() + ".apk"
      }, (d, status) => {
        if (status == 200) {
          doc.showPopDownLoad = false
          console.log("下载成功: " + d.filename);

          // 2. 下载完成，执行安装
          doc.installApk(d.filename);
        } else {
          console.log("下载失败1 ");
          doc.showPopDownLoad = false
          uni.showToast({
            title: '下载失败',
            icon: 'none'
          });
        }
      });
      timeoutTimer = setTimeout(() => {
        if (!hasProgressed) {
          dtask.abort(); // 10秒内完全没进度，强行掐断
          doc.showPopDownLoad = false
          uni.showModal({
            title: '下载提示',
            content: '无法连接到下载服务器，请检查地址是否正确',
            showCancel: false
          });
        }
      }, 10000);

      // 监听下载进度（可选，用于在界面展示进度条）
      dtask.addEventListener("statechanged", (task, status) => {
        switch (task.state) {
          case 3: // 正在下载
            let progress = (task.downloadedSize / task.totalSize) * 100;
            doc.percentNum = parseFloat(progress.toFixed(0))
            if (task.downloadedSize > 0) {
              hasProgressed = true; // 只要有数据流过，就说明地址是通的
              // 可以在这里更新进度条
            }
            // console.log("当前进度：" + progress.toFixed(2) + "%");
            break;
          case 4: //取消下载或下载结束
            console.log("取消下载-4");
            doc.showPopDownLoad = false
            break;
          case 5: //取消下载了
            console.log("取消下载-5");
            doc.showPopDownLoad = false

            break;
        }
      });

      dtask.start(); // 开始下载
      // #endif

    },
    // 调用系统安装界面
    installApk(path) {
      if (path.indexOf('.apk') === -1) {
        console.error("路径识别异常，请检查文件后缀");
      }

      // 1. 获取文件的绝对路径
      let absolutePath = plus.io.convertLocalFileSystemURL(path);

      // 2. 确保包含 file:// 前缀，TCL系统对路径格式要求极高
      if (absolutePath.indexOf("file://") !== 0) {
        absolutePath = "file://" + absolutePath;
      }
      console.log("最终传给系统的路径: " + absolutePath);

      // 3. 优先使用 openFile 唤起系统文件管理器进行安装（TCL电视的有效破除沙盒方案）
      plus.runtime.openFile(absolutePath, {}, (e) => {
        // 回调代表 openFile 失败，退回到标准的 plus.runtime.install
        console.log("openFile唤起失败，尝试降级为标准安装:", e);
        plus.runtime.install(absolutePath, {
          force: true
        }, () => {
          console.log('标准安装成功');
        }, (err) => {
          console.error('标准安装失败详情：', JSON.stringify(err));
          uni.showToast({
            title: '安装被拦截，请在电视设置中允许未知来源应用安装',
            icon: 'none',
            duration: 4000
          });
        });
      });
    },
    stopDownLoad() {
      if (dtask) {
        if (timeoutTimer) {
          clearTimeout(timeoutTimer)
        }
        let fileName = dtask.filename; // 记录文件名
        this.showPopDownLoad = false
        dtask.abort();
        // 执行 abort() 后，上面的 statechanged 会触发 state === 5 的逻辑
        dtask = null;
        // 可选：物理删除下载了一半的文件
        if (fileName) {
          plus.io.resolveLocalFileSystemURL(fileName, (entry) => {
            entry.remove(() => {
              console.log("临时残留文件已清理");
            });
          });
        }
        uni.showToast({
          title: '已停止下载',
          icon: 'none'
        });
      }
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
          success: function (res) {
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
          error: function () {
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
<!-- 视图层 (RenderJS)，运行在 Webview 环境 -->
<script module="tv" lang="renderjs">
	export default {
		methods: {
			// 监听逻辑层 focusSignal 的变化
			focusTrigger(newValue) {
				if (newValue > 0) {
					// 直接操作真实的 DOM 进行聚焦
					const el = document.getElementById('myDefaultBtn');
					if (el && typeof el.focus === 'function') {
						el.focus();
					}
				}
			}
		}
	}
</script>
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
		font-size: 62px;
		width: 100%;
		text-align: left;
		margin-bottom: 68px;
		padding-top: 100px;
		font-weight: bold;
	}

	.setting-in {
		position: absolute;
		/* 总览旧/新两列并排，加宽侧栏避免文字折行 */
		width: 1680px;
		padding: 0 100px;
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
		font-size: 34px;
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
		flex: 1;
		min-width: 0;
	}

	.radio-overview-cols {
		display: flex;
		flex-direction: row;
		align-items: flex-start;
	}

	.radio-overview-col {
		flex: 1;
		min-width: 0;
	}

	.radio-overview-col + .radio-overview-col {
		margin-left: 28px;
	}

	.radio-name1 {
		color: red;
		margin: 14px 0 5px 0px;
		font-size: 40px;
	}

	.radio {
		display: block;
		font-size: 34px;
		margin-top: 20px;
		white-space: nowrap;
	}

	>>>uni-radio .uni-radio-input {
		width: 36px;
		height: 36px;

	}

	>>>uni-radio .uni-radio-input.uni-radio-input-checked:before {
		font-size: 28px;
	}

	.tip-pop {
		position: fixed;
		width: 3840px;
		height: 2160px;
		left: 0;
		top: 0;
		background-color: rgba(0, 0, 0, 0.8);
		z-index: 10;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.tip-content {
		width: 40%;
		height: 300px;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		justify-content: center;

	}

	.tip-btn {
		margin-top: 30px;
		width: 308px;
		height: 128px;
		background: #434343;
		color: #fff;
		font-size: 42px;
		margin-right: 40px;
		text-align: center;
		line-height: 128px;
		border-radius: 5px;
		font-weight: bold;
	}

	.tip-btn:focus {
		background-color: #0075fa;
		border: none;
		outline: #0075fa;
	}

	.pop-text {
		width: 100%;
		text-align: center;
		color: #fff;
		font-size: 38px;
	}

	>>>.uni-progress {
		width: 100%;
		padding-right: 5px;
	}

	>>>.uni-progress-info {
		font-size: 24px;
		color: #fff;
	}

	>>>.uni-progress-bar {
		background-color: #fff;
	}

	>>>.uni-progress[state="green"] .uni-progress-inner-bar {
		background-color: #5555ff !important;
	}

	>>>.uni-progress-bar {
		/* height: 30px !important; */
		border-radius: 8px;
	}

	>>>.uni-progress-inner-bar {
		border-radius: 6px;
		background-image: repeating-linear-gradient(45deg,
				transparent,
				transparent 5px,
				rgba(0, 0, 0, 0.1) 6px,
				rgba(0, 0, 0, 0.1) 15px);
	}
</style>