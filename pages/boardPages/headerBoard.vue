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
			<view style="text-align: right;padding-right: 30px;">
				<text>{{ currentTime0 }}</text>
				<text style="display: inline-block;margin-left: 2px;width: 90px;">{{currentTime1}}</text>
				<text style="margin-left: 10px;">{{currentTime2}}</text>
				<template v-if="currentShiftName">
					<text style="margin: 0 8px;color: #aaa;">|</text>
					<text>{{currentShiftName}}</text>
				</template>
				<i class="scutum-qiehuan21 scutumfont" style="font-size: 20px;margin-left: 10px;cursor: pointer;"
					tabindex="0" @click="changeSkin"></i>
			</view>
			<view class="data-updated-at header-meta-row">
				<text v-if="displayDataUpdatedAt">数据更新 {{ displayDataUpdatedAt }}</text>
				<template v-if="displayDataUpdatedAt && currentVersion">
					<text class="meta-sep">|</text>
				</template>
				<text v-if="currentVersion">{{currentVersion}}</text>
				<image v-if="hasNewVersion" :src="newImg" class="version-new-img"></image>
			</view>
		</view>

	</view>
</template>

<script>
let backImg = require("@/common/images/icon8.png")
let logImg = require("@/common/images/JinLian.png")
let newImg = require("@/common/images/new.png")
let timer0;
let timerVersion;
export default {
  data() {
    return {
      backImg: backImg,
      logImg: logImg,
      newImg: newImg,
      currentTime0: '',
      currentTime1: '',
      currentTime2: "",
      currentServerTime: "",
      currentSkin: "", //1 深色 ；2 浅色;默认浅色
      currentVersion: "",
      hasNewVersion: false,
      currentShiftName: "",
      workShiftList: [],
      displayDataUpdatedAt: "",
      pendingDataUpdated: false
    }
  },
  props: {
    boardName: "",
    // 父组件赋值变化即表示数据已刷新；具体时刻用服务器时间快照
    dataUpdatedAt: {
      type: [String, Number],
      default: ""
    }
  },
  watch: {
    dataUpdatedAt(val) {
      if (!val && val !== 0) {
        this.displayDataUpdatedAt = ""
        this.pendingDataUpdated = false
        return
      }
      this.snapshotDataUpdatedAt()
    }
  },
  computed: {
    headName() {
      switch (this.boardName) {
        case "plan": {
          return "计划看板";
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
          return "自动组装总览看板";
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
        case "ZiDongDevice": {
          return "自动组装车间看板";
          break;
        }
        case "ZiDongProduct": {
          return "自动组装车间看板";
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
    this.$fetchServerNow().then(resultTime => {
      this.currentServerTime = resultTime
      this.startClock();
    })
    this.loadWorkShiftList()
    this.currentSkin = uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2
    //#ifdef APP-PLUS
    plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
      this.currentVersion = wgtinfo.version
    })
    // #endif
    //#ifndef APP-PLUS
    this.currentVersion = this.$store.state.currentVersion
    // #endif
    this.startVersionCheck()
  },
  beforeDestroy() {
    if (timer0) {
      clearInterval(timer0)
      timer0 = null
    }
    if (timerVersion) {
      clearInterval(timerVersion)
      timerVersion = null
    }
  },
  methods: {
    startVersionCheck() {
      this.checkVersionUpdate()
      if (timerVersion) {
        clearInterval(timerVersion)
      }
      timerVersion = setInterval(() => {
        this.checkVersionUpdate()
      }, 10000)
    },
    checkVersionUpdate() {
      const configIp = uni.getStorageSync("ConfigHttpIP")
      if (!configIp) {
        return
      }
      const url = configIp + '/Pad/version_TV.json'
      uni.request({
        url: url + '?t_=' + Date.now(),
        method: 'GET',
        success: (res) => {
          const data = res && res.data
          if (!data || typeof data !== 'object') {
            return
          }
          const hotVersion = data.HotVersionNumber
          //#ifdef APP-PLUS
          plus.runtime.getProperty(plus.runtime.appid, (wgtinfo) => {
            this.currentVersion = wgtinfo.version
            const currentVersionCode = parseInt(String(wgtinfo.version || '').replace(/\./g, ''), 10) || 0
            this.hasNewVersion = hotVersion > currentVersionCode
          })
          // #endif
          //#ifndef APP-PLUS
          const localVersion = this.currentVersion || this.$store.state.currentVersion || ''
          this.currentVersion = localVersion
          const currentVersionCode = parseInt(String(localVersion).replace(/\./g, ''), 10) || 0
          this.hasNewVersion = hotVersion > currentVersionCode
          // #endif
        }
      })
    },
    loadWorkShiftList() {
      const sortFilter = {
        FilterConditions: [],
        SortConditions: []
      }
      this.$http.post("/api/MasterData/GetWorkShiftList", JSON.stringify(sortFilter)).then(res => {
        if (this.$isApiSuccess(res)) {
          const data = this.$getApiData(res)
          this.workShiftList = data.Collection || data || []
          this.updateCurrentShift()
        }
      })
    },
    toMinutes(timeStr) {
      if (!timeStr && timeStr !== 0) return 0
      const m = String(timeStr).match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/)
      if (!m) return 0
      return Number(m[1]) * 60 + Number(m[2])
    },
    updateCurrentShift() {
      if (!this.workShiftList.length || !this.currentServerTime) {
        this.currentShiftName = ""
        return
      }
      const nowMin = this.toMinutes(this.$moment(this.currentServerTime).format("HH:mm:ss"))
      const hit = this.workShiftList.find(item => {
        const start = this.toMinutes(item.StartTime)
        const end = this.toMinutes(item.EndTime)
        const isCrossDay = item.IsCrossDay == 1 || start > end
        if (isCrossDay) {
          return nowMin >= start || nowMin < end
        }
        return nowMin >= start && nowMin < end
      })
      this.currentShiftName = hit ? (hit.WorkShiftName || "") : ""
    },
    snapshotDataUpdatedAt() {
      if (!this.currentServerTime) {
        this.pendingDataUpdated = true
        return
      }
      this.displayDataUpdatedAt = this.$moment(this.currentServerTime).format("HH:mm")
      this.pendingDataUpdated = false
    },
    startClock() {
      const update = () => {
        this.currentTime0 = this.$moment(this.currentServerTime).format("YYYY-MM-DD")
        this.currentTime1 = this.$moment(this.currentServerTime).format("HH:mm:ss")
        const weeks = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
        let w = this.$moment(this.currentServerTime).day()
        this.currentTime2 = weeks[w]
        this.updateCurrentShift()
        let next = this.$moment(this.currentServerTime).add(1, 'seconds').format("YYYY-MM-DD HH:mm:ss")
        this.currentServerTime = next
      };
      update();
      if (this.pendingDataUpdated) {
        this.snapshotDataUpdatedAt()
      }
      if (timer0) {
        clearInterval(timer0)
      }
      timer0 = setInterval(update, 1000);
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

	.data-updated-at {
		text-align: right;
		padding-right: 30px;
		margin-top: 6px;
		font-size: 14px;
		color: #999;
		line-height: 1.2;
	}

	.header-meta-row {
		display: flex;
		align-items: center;
		justify-content: flex-end;
	}

	.meta-sep {
		margin: 0 8px;
		color: #aaa;
	}

	.version-new-img {
		width: 28px;
		height: 28px;
		margin-left: 6px;
		vertical-align: middle;
		display: inline-block;
	}

	.screen-wrapper-1 .board-name {
		top: 14px
	}

	.screen-wrapper-1 .data-updated-at {
		color: #8a97ab;
	}
</style>