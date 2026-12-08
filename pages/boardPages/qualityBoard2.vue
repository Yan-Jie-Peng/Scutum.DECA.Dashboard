<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board boardName="quality" :data-updated-at="dataUpdatedAt"></header-board>
			<view class="main-content" style="flex: 1;padding: 0 10px;">
				<view class="right-panel">
					<view style="height: 60%;display: flex;">
						<view class="left-panel" style="width: 40%;height: 100%;">

							<view class="chart-header"><text class="title"><i
										class="scutumfont scutum-zhuzhuangtu"></i>近1个月TOP缺陷柏拉图(ALL)</text></view>
							<view class="chart-content quality-chart-content">
								<view class="chart-canvas-wrap" :style="{opacity: chartVisible.quality ? 1 : 0}">
									<l-echart ref="qualityChart"></l-echart>
								</view>
							</view>
							<view class="table-out quality-table-out">
								<view class='table-head'>
									<view class='table-col' style="flex:2">不良现象</view>
									<view class='table-col' style="flex:1;white-space: nowrap;">不良数</view>
									<view class='table-col' style="flex:1">不良占比</view>
									<view class='table-col' style="flex:1">累计占比</view>
								</view>
								<view class="table-body">
									<view class="table-row" v-for="(item,index) in topList" :key='index'>
										<view class="table-col" style="flex:2;font-size: 15px;line-height: 16px;">
											{{item.name}}
										</view>
										<view class="table-col table-col-value" style="flex:1">{{item.num}}</view>
										<view class="table-col table-col-value" style="flex:1">{{item.percent2}}%</view>
										<view class='table-col table-col-value' style="flex:1">{{item.percent1}}%</view>
									</view>

									<view class="table-row table-head" style="font-weight: normal;">
										<view class="table-col" style="flex:2;font-size:16px">TOTAL(TOP5)</view>
										<view class="table-col" style="flex:1">{{TotalNum}}</view>
										<view class="table-col" style="flex:1"></view>
										<view class='table-col' style="flex:1"></view>
									</view>
									<view class="table-row table-head" style="font-weight: normal;">
										<view class="table-col" style="flex:2;font-size:16px">TOTAL(ALL)</view>
										<view class="table-col table-col-value" style="flex:1">{{TotalAllNum}}</view>
										<view class="table-col" style="flex:1"></view>
										<view class='table-col' style="flex:1"></view>
									</view>
								</view>
							</view>

						</view>
						<view class="right-panel" style="height: 100%;">
							<view class="chart-box" style="margin-right: 0;height: 100%;">

								<view class="chart-header"><text class="title"><i
											class="scutumfont scutum-zhuzhuangtu"></i>近1个月FQC良率趋势(ALL)
										</text></view>
								<view class="chart-content chart-content-yield goodrate-chart-content">
									<view class="chart-canvas-wrap" :style="{opacity: chartVisible.goodRate ? 1 : 0}">
										<l-echart ref="goodRateChart"></l-echart>
									</view>
									<view v-show="yieldRateLoading" class="loading-text" style="z-index: 2;">加载中...</view>
								</view>
							</view>
						</view>

					</view>
					<view class="footer-devices"
						style="height: 40%;margin-top: 12px;padding-left: 0;padding-right: 0px;">
						<!-- 一屏 5 个；7 个车间（含轨道端子）每 15 秒滚一个 -->
						<view class="chart-row">
							<view
								v-for="(m, mi) in visibleIpqcModules"
								:key="m.key"
								class="chart-box"
								:data-ipqc="m.key"
								:style="mi === 0 ? 'margin-left: 0;' : (mi === visibleIpqcModules.length - 1 ? 'margin-right: 0;' : '')"
							>
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>{{ m.name }} - IPQC合格率</text>
								</view>
								<view class="chart-content">
									<l-echart :ref="m.ref"></l-echart>
								</view>
							</view>
						</view>
					</view>

				</view>
			</view>
			<swiperNotice @visibleSubtitle="setVisibleSubtitle"></swiperNotice>
		</view>
	</view>
</template>

<script>
let timerDevice;
let timerOee;
let timerOee1;
let timerAlarm;
let durationTime0 = 5000;
let timerOutPut;
let timerIpqcCarousel;
import moment from "@/common/js/moment.js"

// 底部 IPQC：一屏 5 个，含轨道端子共 7 个轮播
const IPQC_MODULES = [{
  key: 'output',
  ref: 'outputChart',
  name: '冲压',
  code: '35110100'
}, {
  key: 'timeOee',
  ref: 'timeOeeChart',
  name: '五金',
  code: '35110300'
}, {
  key: 'performanceOee',
  ref: 'performanceChart',
  name: '注塑',
  code: '35110200'
}, {
  key: 'ZzOee',
  ref: 'ZzChart',
  name: '自动组装',
  code: '35110001'
}, {
  key: 'SGOee',
  ref: 'SGChart',
  name: '手工线',
  code: '35110000'
}, {
  key: 'KGOee',
  ref: 'KGChart',
  name: '开关',
  code: '35110002',
  altCodes: ['35110002-1']
}, {
  key: 'GDOee',
  ref: 'GDChart',
  name: '轨道端子',
  code: '35110004'
}]
const IPQC_VISIBLE_COUNT = 5
const IPQC_CAROUSEL_MS = 15 * 1000
import {
  createBoardPoll
} from '@/common/js/boardPoll.js'
let backLine = require("@/common/images/icon9.png")
let chartIcon = require("@/common/images/icon7.png")
let green0Icon = require("@/common/images/green0.png")
let red0Icon = require("@/common/images/red0.png")
import * as echarts from 'echarts';
let colorList1 = ['rgba(213, 5, 8,0.7)', 'rgba(0, 203, 0,0.7)', 'rgba(59,130,246,0.7)', 'rgba(75, 226, 226,0.7)',
  'rgba(254,105,184,0.7)', 'rgba(255,255,0,0.7)', 'rgba(202,134,34,0.7)', 'rgba(85,0,127,0.7)',
  'rgba(189,162,154,0.7)', 'rgba(170, 85, 0, 0.7)', 'rgba(170, 170, 0, 0.7)'
];
let colorList2 = ['rgba(213, 5, 8, 1.0)', 'rgba(0, 203, 0, 1.0)', 'rgba(59,130,246,1)', 'rgba(75, 226, 226, 1.0)',
  'rgba(254,105,184,1)', 'rgba(255,255,0,1)', 'rgba(202,134,34,1)', 'rgba(85,0,127,1)', 'rgba(189,162,154,1)',
  'rgba(170, 85, 0,1)', 'rgba(170, 170, 0, 1)'

];
import {
  optionLine1
} from "@/common/echartOptions/optionLine1.js"
import {
  optionLine2
} from "@/common/echartOptions/optionLine2.js"
import {
  optionBar1
} from "@/common/echartOptions/optionBar1.js"
import {
  optionBar2
} from "@/common/echartOptions/optionBar2.js"
export default {
  name: 'Dashboard',
  data() {
    return {
      topList: [],
      TotalNum: 0,
      TotalAllNum: 0,
      yieldRateLoading: true,
      charts: {},
      loadingDevice: true,
      startIndex: 0,
      // 定时器引用
      timer: null,
      // 轮播间隔（毫秒）
      intervalDevice: 10 * 1000,
      AlarmList: [],
      chartIcon: chartIcon,
      green0Icon: green0Icon,
      red0Icon: red0Icon,
      backLine: backLine,
      showPage: false,
      scaleStyle: 'transform: translate(-50%, -50%) scale(1, 1);', // 初始强制为1，防止图表变小

      timer: null,
      charts: {},
      tabs: {
        oee: 'day',
        output: 'day',
        energy: 'day'
      },


      WorkOrderList: [],
      currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2, //1 深色 ；2 浅色
      displayList: [],
      showSubtitle: false,
      AreaList: [],
      AreaId: [],
      todayStr: '',
      serverNow: '',
      dataUpdatedAt: '',
      chartVisible: {
        quality: false,
        goodRate: false
      },
      ipqcModules: IPQC_MODULES,
      ipqcStartIndex: 0,
      ipqcVisibleCount: IPQC_VISIBLE_COUNT
    };
  },
  computed: {
    visibleIpqcModules() {
      const all = this.ipqcModules || []
      const n = all.length
      if (!n) {
        return []
      }
      const count = Math.min(this.ipqcVisibleCount || IPQC_VISIBLE_COUNT, n)
      const start = ((this.ipqcStartIndex % n) + n) % n
      const list = []
      for (let i = 0; i < count; i++) {
        list.push(all[(start + i) % n])
      }
      return list
    }
  },
  created() {
    this._pollPeriod = createBoardPoll(() => this.$store.state.PeriodTime, {
      onSuccess: () => this.touchDataUpdatedAt()
    })
  },
  mounted() {
    // 使用严谨的渲染顺序：先恢复比例1:1加载图表，再进行自适应拉伸
    this.$nextTick(() => {
      this.reRenderScaleAndCharts();
    });

    // 监听屏幕尺寸变化（防抖 + 固定 this）
    this._onWindowResize = () => {
      clearTimeout(this._resizeTimer)
      this._resizeTimer = setTimeout(() => {
        this.reRenderScaleAndCharts()
      }, 200)
    }
    uni.onWindowResize(this._onWindowResize)
    // #ifdef H5
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this._onWindowResize)
    }
    // #endif
    uni.$on("changeSkin", e => {
      this.currentSkin = e
      this.updateSkin()
    })
  },
  beforeUnmount() {
    uni.$off('changeSkin')
    this.stopRolling();
    this.unbindWindowResize()
  },
  beforeDestroy() {
    this.unbindWindowResize()
    uni.offWindowResize(this._onWindowResize);
    Object.values(this.charts).forEach(chart => chart && chart.dispose());
    this.stopRolling();
  },
  methods: {
    unbindWindowResize() {
      clearTimeout(this._resizeTimer)
      this._resizeTimer = null
      if (this._onWindowResize) {
        try {
          uni.offWindowResize(this._onWindowResize)
        } catch (e) { }
        // #ifdef H5
        if (typeof window !== 'undefined') {
          window.removeEventListener('resize', this._onWindowResize)
        }
        // #endif
      }
    },
    stopRolling() {
      if (timerOutPut) {
        clearTimeout(timerOutPut)
      }
      if (timerIpqcCarousel) {
        clearInterval(timerIpqcCarousel)
        timerIpqcCarousel = null
      }
      if (this._pollPeriod) this._pollPeriod.stop()
    },
    startIpqcCarousel() {
      if (timerIpqcCarousel) {
        clearInterval(timerIpqcCarousel)
      }
      if ((this.ipqcModules || []).length <= this.ipqcVisibleCount) {
        return
      }
      timerIpqcCarousel = setInterval(() => {
        const n = (this.ipqcModules || []).length
        if (n <= this.ipqcVisibleCount) {
          return
        }
        this.ipqcStartIndex = (this.ipqcStartIndex + 1) % n
        this.$nextTick(() => {
          this.rebindVisibleIpqcCharts()
        })
      }, IPQC_CAROUSEL_MS)
    },
    rebindVisibleIpqcCharts() {
      ; (this.visibleIpqcModules || []).forEach(m => {
        const cached = this._ipqcChartData && this._ipqcChartData[m.key]
        const node = this.getChartRef(m.ref)
        if (!node || !node.init) {
          return
        }
        const existing = this.charts[m.key]
        const disposed = existing && typeof existing.isDisposed === 'function' && existing.isDisposed()
        const apply = (chart) => {
          this.charts[m.key] = chart
          if (cached) {
            this.renderIpqcLineChart(cached.arrX, cached.arrY, cached.name)
          } else {
            chart.setOption(this.buildIpqcLineOption([]))
          }
          this.scheduleChartResize(m.ref, m.key)
        }
        if (!existing || disposed) {
          node.init(echarts, apply)
        } else {
          apply(existing)
        }
      })
    },
    setVisibleSubtitle(val) {
      this.showSubtitle = val
    },
    touchDataUpdatedAt() {
      // 仅作刷新信号；展示时刻由 headerBoard 按服务器时间快照
      this.dataUpdatedAt = Date.now()
    },
    ensureServerToday() {
      return this.$fetchServerNow().then(serverNow => {
        this.serverNow = serverNow
        this.todayStr = this.$moment(serverNow).format('YYYY-MM-DD')
        return this.todayStr
      })
    },
    updateSkin() {
      this.initQualityChart()
      if (this._yieldRateChartData) {
        this.renderYieldRateChart(this._yieldRateChartData.arrX, this._yieldRateChartData.arrY)
      } else {
        this.initgoodRateChart()
      }
      ; (this.ipqcModules || []).forEach(m => {
        const cached = this._ipqcChartData && this._ipqcChartData[m.key]
        if (cached) {
          this.renderIpqcLineChart(cached.arrX, cached.arrY, cached.name)
        } else {
          this.applyIpqcChartSkin(m.key)
        }
      })
    },
    reapplyCachedCharts() {
      if (this.topList && this.topList.length && this.charts.quality) {
        this.renderQualityChart(this.topList)
      }
      if (this._yieldRateChartData) {
        this.renderYieldRateChart(this._yieldRateChartData.arrX, this._yieldRateChartData.arrY)
      }
      ; (this.ipqcModules || []).forEach(m => {
        const cached = this._ipqcChartData && this._ipqcChartData[m.key]
        if (cached) {
          this.renderIpqcLineChart(cached.arrX, cached.arrY, cached.name)
        } else {
          this.applyIpqcChartSkin(m.key)
        }
      })
    },
    applyIpqcChartSkin(key) {
      const chart = this.charts[key]
      if (!chart || !chart.setOption) {
        return
      }
      const textColor = this.$store.state.getTextColor
      const lineColor = this.currentSkin == 1 ? '#3b82f6' : '#2563eb'
      chart.setOption({
        xAxis: {
          axisLabel: {
            color: textColor
          }
        },
        yAxis: {
          axisLabel: {
            color: textColor
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          itemStyle: {
            color: lineColor
          },
          lineStyle: {
            color: lineColor
          }
        },
        {
          itemStyle: {
            color: lineColor
          },
          lineStyle: {
            color: lineColor
          }
        }
        ]
      })
    },
    // 【核心解决：大屏图表变小/错位问题】（对齐 OverviewBoard3 / productBoard2）
    reRenderScaleAndCharts() {
      this.scaleStyle = `transform: translate(-50%, -50%) scale(1, 1);`;

      setTimeout(() => {
        if (Object.keys(this.charts).length === 0) {
          this.initAllCharts();
        } else {
          this.resizeAllCharts()
          this.reapplyCachedCharts()
        }

        setTimeout(() => {
          this.handleScale();
          this.showPage = true
          setTimeout(() => {
            this.resizeAllCharts()
          }, 80)
        }, 100);
      }, 100);
    },
    handleScale() {
      try {
        const info = uni.getSystemInfoSync();
        const ww = info.windowWidth;
        const wh = info.windowHeight;
        const scaleX = ww / 1920;
        const scaleY = wh / 1080;
        this.scaleStyle = `transform: translate(-50%, -50%) scale(${scaleX}, ${scaleY});`;
      } catch (e) {
        console.error('获取系统尺寸失败', e);
      }
    },
    //获取两个日期之间所有的日期
    getDaysBetween(startDate, endDate) {
      let daysList = [];
      let SDate = moment(startDate);
      let EDate = moment(endDate);
      let xt;
      daysList.push(SDate.format("YYYY-MM-DD"));
      while (SDate.add(1, "days").isBefore(EDate)) { // 注意这里add方法处理后SDate对象已经改变。      
        daysList.push(SDate.format("YYYY-MM-DD"));
      }
      daysList.push(EDate.format("YYYY-MM-DD"));
      return daysList
    },
    initAllCharts() {
      this.ensureServerToday().then(() => {
        this.initQualityChart()
        this.initOutputChart([], []);
        this.initgoodRateChart();
        this.getArea()
      })
    },
    getImg(item) {
      let EqImage = this.$getPathByServerPath(item)
      return EqImage
    },

    getChartRef(refName) {
      const ref = this.$refs[refName];
      return Array.isArray(ref) ? ref[0] : ref;
    },
    /** 屏幕相对 1920×1080 的缩放（只读系统尺寸，不读 scaleStyle，避免临时 scale=1 干扰） */
    getScreenScale() {
      try {
        const info = uni.getSystemInfoSync()
        const sx = (info.windowWidth || 1920) / 1920
        const sy = (info.windowHeight || 1080) / 1080
        return {
          sx: sx > 0 ? sx : 1,
          sy: sy > 0 ? sy : 1
        }
      } catch (e) {
        return {
          sx: 1,
          sy: 1
        }
      }
    },
    chartContentSelector(refName) {
      const ipqcRefKey = {
        outputChart: 'output',
        timeOeeChart: 'timeOee',
        performanceChart: 'performanceOee',
        ZzChart: 'ZzOee',
        SGChart: 'SGOee',
        KGChart: 'KGOee',
        GDChart: 'GDOee'
      }
      if (ipqcRefKey[refName]) {
        return '.chart-row .chart-box[data-ipqc="' + ipqcRefKey[refName] + '"] .chart-content'
      }
      const map = {
        qualityChart: '.quality-chart-content',
        goodRateChart: '.goodrate-chart-content'
      }
      return map[refName] || null
    },
    /** 设计稿兜底尺寸（1920×1080 布局坐标） */
    getDesignFallbackSize(refName) {
      const map = {
        qualityChart: {
          width: 720,
          height: 280
        },
        goodRateChart: {
          width: 1100,
          height: 500
        },
        outputChart: {
          width: 300,
          height: 280
        },
        timeOeeChart: {
          width: 300,
          height: 280
        },
        performanceChart: {
          width: 300,
          height: 280
        },
        ZzChart: {
          width: 300,
          height: 280
        },
        SGChart: {
          width: 300,
          height: 280
        },
        KGChart: {
          width: 300,
          height: 280
        },
        GDChart: {
          width: 300,
          height: 280
        }
      }
      return map[refName] || null
    },
    /**
     * H5 同步量父级布局尺寸（offsetWidth 不受 CSS transform scale 影响）
     * App 无 DOM 时返回 null，走设计稿兜底
     */
    getSyncContentSize(refName) {
      const selector = this.chartContentSelector(refName)
      if (!selector) {
        return null
      }
      try {
        // #ifdef H5
        const root = this.$el
        const el = root && root.querySelector ? root.querySelector(selector) : null
        if (el && el.offsetWidth > 40 && el.offsetHeight > 40) {
          const style = window.getComputedStyle ? window.getComputedStyle(el) : null
          const padX = style ? (parseFloat(style.paddingLeft) || 0) + (parseFloat(style.paddingRight) || 0) : 30
          const padY = style ? (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0) : 30
          return {
            width: Math.max(1, Math.floor(el.offsetWidth - padX)),
            height: Math.max(1, Math.floor(el.offsetHeight - padY))
          }
        }
        // #endif
      } catch (e) { }
      return null
    },
    /** init 前一次性定尺寸：同步量 > 设计稿 */
    resolveChartSizeSync(refName) {
      return this.getSyncContentSize(refName) || this.getDesignFallbackSize(refName)
    },
    applyChartSize(refName, chartKey, size) {
      if (!size || !(size.width > 0) || !(size.height > 0)) {
        return false
      }
      const node = this.getChartRef(refName)
      const chart = chartKey ? this.charts[chartKey] : null
      if (node && typeof node.resize === 'function') {
        node.resize(size)
        return true
      }
      if (chart && chart.resize) {
        chart.resize(size)
        return true
      }
      return false
    },
    /**
     * 顶部图专用：定尺寸 → init → resize → setOption → 再显示，避免中间帧闪烁
     */
    initSizedChart(refName, chartKey, options) {
      const node = this.getChartRef(refName)
      if (!node || !node.init) {
        return
      }
      const size = this.resolveChartSizeSync(refName) || {
        width: 600,
        height: 300
      }
      if (this.chartVisible[chartKey] !== undefined) {
        this.$set(this.chartVisible, chartKey, false)
      }
      node.init(echarts, size, chart => {
        this.applyChartSize(refName, chartKey, size)
        chart.setOption(options, true)
        this.charts[chartKey] = chart
        this.$nextTick(() => {
          this.applyChartSize(refName, chartKey, size)
          if (this.chartVisible[chartKey] !== undefined) {
            this.$set(this.chartVisible, chartKey, true)
          }
        })
      })
    },
    updateSizedChart(refName, chartKey, options) {
      const chart = this.charts[chartKey]
      if (!chart) {
        return false
      }
      const size = this.resolveChartSizeSync(refName)
      chart.setOption(options, true)
      if (size) {
        this.applyChartSize(refName, chartKey, size)
      }
      if (this.chartVisible[chartKey] !== undefined) {
        this.$set(this.chartVisible, chartKey, true)
      }
      return true
    },
    scheduleChartResize(refName, chartKey) {
      const size = this.resolveChartSizeSync(refName)
      this.applyChartSize(refName, chartKey, size)
    },
    resizeAllCharts() {
      const pairs = [
        ['qualityChart', 'quality'],
        ['goodRateChart', 'goodRate'],
        ['outputChart', 'output'],
        ['timeOeeChart', 'timeOee'],
        ['performanceChart', 'performanceOee'],
        ['ZzChart', 'ZzOee'],
        ['SGChart', 'SGOee'],
        ['KGChart', 'KGOee']
      ]
      this.$nextTick(() => {
        pairs.forEach(([refName, key]) => {
          if (this.charts[key]) {
            this.scheduleChartResize(refName, key)
          }
        })
      })
    },
    getCommonGrid() {
      return {
        top: '14%',
        left: '2%',
        right: '2%',
        bottom: '4%',
        containLabel: true
      };
    },
    formatRateLabel(params) {
      if (params.value == null || params.value <= 0) {
        return ''
      }
      return parseFloat(Number(params.value).toFixed(2)) + ''
    },
    getSplitLine() {
      return {
        show: true,
        lineStyle: {
          color: this.$store.state.getLineColor,
          type: 'solid'
        }
      };

    },

    getArea() {
      this.$http.post("/api/FactoryModel/GetAreaList", "{}").then(res => {
        if (this.$isApiSuccess(res)) {
          let result = this.$getApiData(res).Collection
          this.AreaList = result
          let list = this.AreaList
          if (list.length == 0) {
            return
          } else {
            this.refreshAllAreaPeriodKpi()
          }
        }
      })
    },
    periodAreaDefs() {
      return (this.ipqcModules || IPQC_MODULES).map(m => ({
        code: m.code,
        name: m.name,
        altCodes: m.altCodes || []
      }))
    },
    findPeriodArea(list, def) {
      const codes = [def.code].concat(def.altCodes || [])
      return (list || []).find(a => codes.indexOf(a.AreaCode) >= 0)
    },
    refreshAllAreaPeriodKpi() {
      const list = this.AreaList || []
      if (!list.length) {
        return
      }
      if (!this._pollPeriod || !this._pollPeriod.begin()) {
        return
      }
      const done = (ok) => this._pollPeriod.finish(ok, () => this.refreshAllAreaPeriodKpi())
      this.ensureServerToday().then(() => {
        const tasks = [this.refreshDefectPareto(), this.refreshYieldRateChart()]
        this.periodAreaDefs().forEach(def => {
          const area = this.findPeriodArea(list, def)
          if (area) {
            tasks.push(this.fetchIpqcPatrolRate(area.AreaId, def.name))
          }
        })
        return Promise.all(tasks)
      }).then(() => {
        done(true)
      }).catch(() => {
        done(false)
      })
    },
    ipqcChartKey(name) {
      const hit = (this.ipqcModules || IPQC_MODULES).find(m => m.name === name)
      return hit ? hit.key : null
    },
    // InspType: 1000首件 / 1100巡检 / 1300终检；统一分页接口，PageSize=9999
    fetchInspOrderPage(inspType, areaId, start, end, orderStatus) {
      const query = {
        InspType: inspType,
        StartDate: start,
        EndDate: end,
        PageIndex: 1,
        PageSize: 9999
      }
      if (areaId != null && areaId !== '') {
        query.AreaId = Number(areaId)
      }
      if (orderStatus != null && orderStatus !== '') {
        query.OrderStatus = String(orderStatus)
      }
      return this.$http.post('/api/QualityMgmt/GetInspOrderPage', JSON.stringify(query)).then(res => {
        if (!this.$isApiSuccess(res)) {
          return []
        }
        const raw = this.$getApiData(res)
        if (Array.isArray(raw)) {
          return raw
        }
        return (raw && (raw.Collection || raw.Items || raw.List)) || []
      }).catch(() => [])
    },
    fetchPatrolInspList(areaId, start, end, orderStatus) {
      return this.fetchInspOrderPage(1100, areaId, start, end, orderStatus)
    },
    fetchFirstArticleInspList(areaId, start, end, orderStatus) {
      return this.fetchInspOrderPage(1000, areaId, start, end, orderStatus)
    },
    mergeIpqcInspLists(lists) {
      const merged = []
      const seen = new Set()
        ; (lists || []).forEach(arr => {
          ; (arr || []).forEach(row => {
            const id = row.InspOrderId
            if (id != null) {
              if (seen.has(id)) {
                return
              }
              seen.add(id)
            }
            merged.push(row)
          })
        })
      return merged
    },
    fetchIpqcPatrolRate(areaId, name) {
      const end = this.todayStr
      const start = this.$moment(end).add(-6, 'days').format('YYYY-MM-DD')
      return Promise.all([
        this.fetchPatrolInspList(areaId, start, end, '110,200'),
        this.fetchFirstArticleInspList(areaId, start, end, '110,200')
      ]).then((groups) => {
        const list = this.mergeIpqcInspLists(groups)
        const dateArr = this.$getDaysBetween(start, end)
        const dayMap = {}
        dateArr.forEach(d => {
          dayMap[d] = {
            total: 0,
            pass: 0
          }
        })
        list.forEach(item => {
          const day = this.$moment(item.InspOrderDate).format('YYYY-MM-DD')
          if (!dayMap[day]) {
            return
          }
          dayMap[day].total += 1
          if (Number(item.InspResult) === 1) {
            dayMap[day].pass += 1
          }
        })
        const arrX = []
        const arrY = []
        dateArr.forEach(d => {
          arrX.push(this.$moment(d).format('MM/DD'))
          const row = dayMap[d]
          if (!row || row.total <= 0) {
            arrY.push(0)
          } else {
            arrY.push(parseFloat(((row.pass / row.total) * 100).toFixed(2)))
          }
        })
        this.renderIpqcLineChart(arrX, arrY, name)
      })
    },
    buildIpqcGapSeries(arrY) {
      const list = arrY || []
      const solid = list.map(v => (v > 0 ? v : null))
      // 每个断点间隙单独一段虚线，避免一条 series + connectNulls 串起所有端点
      const dashedSegments = []
      let prevIdx = -1
      for (let i = 0; i < list.length; i++) {
        if (list[i] > 0) {
          if (prevIdx >= 0 && i - prevIdx > 1) {
            const seg = list.map(() => null)
            seg[prevIdx] = list[prevIdx]
            seg[i] = list[i]
            dashedSegments.push(seg)
          }
          prevIdx = i
        }
      }
      return {
        solid,
        dashedSegments
      }
    },
    buildIpqcDashedSeriesList(lineColor, dashedSegments) {
      return (dashedSegments || []).map(data => ({
        name: '断点连接',
        type: 'line',
        connectNulls: true,
        smooth: false,
        symbol: 'none',
        itemStyle: {
          color: lineColor
        },
        lineStyle: {
          color: lineColor,
          width: 2,
          type: 'dashed'
        },
        data,
        silent: true,
        z: 1
      }))
    },
    // 合格率 Y 轴：默认 90～100，刻度 90/92/94/96/98/100
    // 有低于 90 的有效点时，按最低值向下取整到 5 的倍数；无数据/0/null 不参与
    rateAxisMin(arrY, defaultMin = 90) {
      const vals = (arrY || [])
        .map(v => (v == null || v === '' ? null : Number(v)))
        .filter(v => v !== null && !isNaN(v) && v > 0)
      if (!vals.length) return defaultMin
      const minVal = Math.min.apply(null, vals)
      if (minVal >= defaultMin) return defaultMin
      return Math.max(0, Math.floor(minVal / 5) * 5)
    },
    rateAxisOption(arrY) {
      const min = this.rateAxisMin(arrY)
      return {
        min,
        max: 100,
        // 从 90 起用 2 分格；低于 90 时用 5
        interval: min >= 90 ? 2 : 5
      }
    },
    renderIpqcLineChart(arrX, arrY, name) {
      const chartKey = this.ipqcChartKey(name)
      if (!chartKey) {
        return
      }
      if (!this._ipqcChartData) {
        this._ipqcChartData = {}
      }
      this._ipqcChartData[chartKey] = {
        arrX,
        arrY,
        name
      }
      const chart = this.charts[chartKey]
      if (!chart || (typeof chart.isDisposed === 'function' && chart.isDisposed())) {
        return
      }
      const textColor = this.$store.state.getTextColor
      const lineColor = this.currentSkin == 1 ? '#3b82f6' : '#2563eb'
      const seriesData = this.buildIpqcGapSeries(arrY)
      const self = this
      chart.setOption({
        animation: false,
        grid: this.getCommonGrid(),
        xAxis: {
          type: 'category',
          data: arrX,
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.xAxisLabelSize,
            rotate: 40,
            interval: 0,
            hideOverlap: false
          }
        },
        yAxis: {
          type: 'value',
          ...this.rateAxisOption(arrY),
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.yAxisLabelSize,
            formatter: '{value}%'
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          name: 'IPQC合格率',
          type: 'line',
          connectNulls: false,
          smooth: false,
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: lineColor
          },
          lineStyle: {
            color: lineColor,
            width: 2,
            type: 'solid'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: this.currentSkin == 1 ? 'rgba(59, 130, 246, 0.28)' :
                'rgba(37, 99, 235, 0.22)'
            },
            {
              offset: 1,
              color: this.currentSkin == 1 ? 'rgba(59, 130, 246, 0)' :
                'rgba(37, 99, 235, 0)'
            }
            ])
          },
          label: {
            show: true,
            position: 'top',
            color: textColor,
            fontSize: 12,
            formatter: function (params) {
              return self.formatRateLabel(params)
            }
          },
          data: seriesData.solid
        },
        ...this.buildIpqcDashedSeriesList(lineColor, seriesData.dashedSegments)
        ]
      }, true)
      this.$nextTick(() => {
        const mod = (this.ipqcModules || IPQC_MODULES).find(m => m.key === chartKey)
        if (mod) {
          this.scheduleChartResize(mod.ref, chartKey)
        }
      })
    },
    buildIpqcLineOption(arrX) {
      const textColor = this.$store.state.getTextColor
      const lineColor = this.currentSkin == 1 ? '#3b82f6' : '#2563eb'
      const emptyY = (arrX || []).map(() => null)
      const self = this
      return {
        grid: this.getCommonGrid(),
        animation: false,
        xAxis: {
          type: 'category',
          data: arrX,
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.xAxisLabelSize,
            rotate: 40,
            interval: 0,
            hideOverlap: false
          }
        },
        yAxis: {
          type: 'value',
          min: 90,
          max: 100,
          interval: 2,
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.yAxisLabelSize,
            formatter: '{value}%'
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          name: 'IPQC合格率',
          type: 'line',
          connectNulls: false,
          smooth: false,
          symbol: 'circle',
          symbolSize: 8,
          itemStyle: {
            color: lineColor
          },
          lineStyle: {
            color: lineColor,
            width: 2,
            type: 'solid'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: this.currentSkin == 1 ? 'rgba(59, 130, 246, 0.28)' :
                'rgba(37, 99, 235, 0.22)'
            },
            {
              offset: 1,
              color: this.currentSkin == 1 ? 'rgba(59, 130, 246, 0)' :
                'rgba(37, 99, 235, 0)'
            }
            ])
          },
          label: {
            show: true,
            position: 'top',
            color: textColor,
            fontSize: 12,
            formatter: function (params) {
              return self.formatRateLabel(params)
            }
          },
          data: emptyY
        }
        ]
      }
    },
    refreshYieldRateChart() {
      const end = this.todayStr
      const start = this.$moment(end).add(-1, 'months').format('YYYY-MM-DD')
      return this.fetchInspOrderPage(1300, null, start, end, '110,200').then(list => {
        // 排除冲压、五金车间后再算良品率
        const excludeCodes = ['35110100', '35110300']
        const excludeIds = (this.AreaList || [])
          .filter(a => excludeCodes.indexOf(a.AreaCode) >= 0)
          .map(a => a.AreaId)
        const dateArr = this.$getDaysBetween(start, end)
        const dayMap = {}
        dateArr.forEach(d => {
          dayMap[d] = {
            qty: 0,
            qualified: 0
          }
        })
          ; (list || []).forEach(item => {
            const areaId = item.AreaId
            const areaCode = item.AreaCode
            if ((areaId != null && excludeIds.indexOf(areaId) >= 0) ||
              (areaCode && excludeCodes.indexOf(areaCode) >= 0)) {
              return
            }
            const day = this.$moment(item.InspOrderDate).format('YYYY-MM-DD')
            if (!dayMap[day]) {
              return
            }
            dayMap[day].qty += Number(item.Qty) || 0
            dayMap[day].qualified += Number(item.QualifiedQty) || 0
          })
        const arrX = []
        const arrY = []
        dateArr.forEach(d => {
          arrX.push(this.$moment(d).format('MM/DD'))
          const row = dayMap[d]
          if (!row || row.qty <= 0) {
            arrY.push(0)
          } else {
            arrY.push(parseFloat(((row.qualified / row.qty) * 100).toFixed(2)))
          }
        })
        this.renderYieldRateChart(arrX, arrY)
      }).catch(() => {
        this.renderYieldRateChart([], [])
      }).finally(() => {
        this.yieldRateLoading = false
        this.scheduleChartResize('goodRateChart', 'goodRate')
      })
    },
    initgoodRateChart() {
      this.refreshYieldRateChart()
    },
    resizeYieldRateChart() {
      this.scheduleChartResize('goodRateChart', 'goodRate')
    },
    renderYieldRateChart(arrX, arrY) {
      arrX = arrX || []
      arrY = arrY || []
      this._yieldRateChartData = {
        arrX,
        arrY
      }
      const chartNodeGoodRate = this.getChartRef('goodRateChart');
      if (!chartNodeGoodRate || !chartNodeGoodRate.init) return;

      const dense = arrX.length > 14
      const textColor = this.$store.state.getTextColor
      const lineColor = this.currentSkin == 1 ? '#34d399' : '#10b981'
      const seriesData = this.buildIpqcGapSeries(arrY)
      const self = this
      const options = {
        animation: false,
        grid: {
          top: '6%',
          left: '2%',
          right: '2%',
          bottom: dense ? 8 : 2,
          containLabel: true
        },
        xAxis: {
          type: 'category',
          data: arrX,
          axisLabel: {
            color: textColor,
            fontSize: dense ? 11 : this.$store.state.xAxisLabelSize,
            rotate: 40,
            interval: 0,
            hideOverlap: false
          },
          axisLine: {
            lineStyle: {
              color: textColor
            }
          }
        },
        yAxis: {
          type: 'value',
          ...this.rateAxisOption(arrY),
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.yAxisLabelSize,
            formatter: '{value}%'
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          name: '良品率',
          type: 'line',
          connectNulls: false,
          smooth: false,
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: {
            color: lineColor
          },
          lineStyle: {
            color: lineColor,
            width: 2,
            type: 'solid'
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: this.currentSkin == 1 ? 'rgba(52, 211, 153, 0.32)' :
                'rgba(16, 185, 129, 0.26)'
            },
            {
              offset: 1,
              color: this.currentSkin == 1 ? 'rgba(52, 211, 153, 0)' :
                'rgba(16, 185, 129, 0)'
            }
            ])
          },
          label: {
            show: true,
            position: 'top',
            distance: 6,
            color: textColor,
            fontSize: dense ? 11 : 14,
            formatter: function (params) {
              return self.formatRateLabel(params)
            }
          },
          data: seriesData.solid,
          z: 2
        },
        ...this.buildIpqcDashedSeriesList(lineColor, seriesData.dashedSegments)
        ]
      }
      if (this.updateSizedChart('goodRateChart', 'goodRate', options)) {
        return
      }
      this.initSizedChart('goodRateChart', 'goodRate', options)
    },
    initOutputChart(dataX, dataY) {
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      let arrX = []
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))
      })
      let option = this.buildIpqcLineOption(arrX)
      if (!this._ipqcChartData) {
        this._ipqcChartData = {}
      }
      const emptyY = arrX.map(() => 0)
        // 先缓存全部模块数据；仅初始化当前可见的图
        ; (this.ipqcModules || IPQC_MODULES).forEach(m => {
          if (!this._ipqcChartData[m.key]) {
            this._ipqcChartData[m.key] = {
              arrX,
              arrY: emptyY.slice(),
              name: m.name
            }
          }
        })
      this.rebindVisibleIpqcCharts()
      this.startIpqcCarousel()
    },
    // //冲压良率趋势
    // getOutputData() {
    // 	if (timerOutPut) {
    // 		clearTimeout(timerOutPut)
    // 	}
    // 	timerOutPut = setTimeout(() => {
    // 		this.getOutputData()
    // 	}, durationTime0)
    // 	let start = moment().add(-6, 'days').format("YYYY-MM-DD")
    // 	let end = moment().format("YYYY-MM-DD")
    // 	let dateArr = this.$getDaysBetween(start, end)

    // 	let url = "/api/PerfAnalysis/getEqOutPutStatistic?beginDateTime=" + start + "&endDateTime=" +
    // 		end + "&eqId=0"
    // 	this.$http
    // 		.post(url)
    // 		.then(res => {
    // 			if (this.$isApiSuccess(res)) {
    // 				let result0 = this.$getApiData(res)
    // 				let dataList = result0
    // 				let arrX = []
    // 				let arrY = []
    // 				dateArr.forEach(item => {
    // 					arrX.push(moment(item).format("MM/DD"))
    // 					let arr = dataList.filter(a => {
    // 						return moment(a.Day).format("YYYY-MM-DD") == item
    // 					})
    // 					let numAll = 0
    // 					arr.forEach(a => {
    // 						numAll = numAll + parseFloat((a.CycleCount).toFixed(1))
    // 					})
    // 					let avg = arr.length == 0 ? 0 : numAll / arr.length
    // 					arrY.push(parseFloat(avg.toFixed(1)))
    // 				})
    // 				arrY = [90, 95, 92, 95, 93, 91, 90] ///////
    // 				let maxY = 100
    // 				let maxArr = []
    // 				arrY.forEach(a => {
    // 					maxArr.push(maxY)
    // 				})
    // 				let symbolY = []
    // 				arrY.forEach(a => {
    // 					if (a > 0) {
    // 						symbolY.push({
    // 							value: a,
    // 							symbol: 'rect',
    // 							symbolSize: [15, 3],
    // 							symbolOffset: [0, -5],
    // 							symbolPosition: 'end',

    // 						})
    // 					} else {
    // 						symbolY.push({
    // 							value: a,
    // 							symbol: 'rect',
    // 							symbolSize: [15, 3],
    // 							symbolOffset: [0, -1],
    // 							symbolPosition: 'end',

    // 						})
    // 					}
    // 				})
    // 				this.charts.output.setOption({
    // 					xAxis: {
    // 						data: arrX,
    // 					},
    // 					series: [{
    // 							data: maxArr
    // 						},
    // 						{
    // 							data: arrY
    // 						},
    // 						{ //顶部的白色横杠
    // 							data: symbolY,
    // 						},
    // 					]
    // 				});
    // 			}
    // 		})
    // },
    //五金加工良率趋势
    getTimeOeeData() {
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      let arrX = []
      let arrY = []
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))
      })
      arrY = [92, 91, 94, 92, 93, 94, 90] ///////
      let maxY = 100
      let maxArr = []
      arrY.forEach(a => {
        maxArr.push(maxY)
      })
      let symbolY = []
      arrY.forEach(a => {
        if (a > 0) {
          symbolY.push({
            value: a,
            symbol: 'rect',
            symbolSize: [15, 3],
            symbolOffset: [0, -5],
            symbolPosition: 'end',

          })
        } else {
          symbolY.push({
            value: a,
            symbol: 'rect',
            symbolSize: [15, 3],
            symbolOffset: [0, -1],
            symbolPosition: 'end',

          })
        }
      })
      this.charts.timeOee.setOption({
        xAxis: {
          data: arrX,
        },
        series: [{
          data: maxArr
        },
        {
          data: arrY
        },
        { //顶部的白色横杠
          data: symbolY,
        },
        ]
      });
    },
    // 注塑良率趋势 
    getPerformanceOeeData() {
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      let arrX = []
      let arrY = []
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))
      })
      arrY = [92, 94, 95, 96, 97, 94, 96] ///////
      let maxY = 100
      let maxArr = []
      arrY.forEach(a => {
        maxArr.push(maxY)
      })
      let symbolY = []
      arrY.forEach(a => {
        if (a > 0) {
          symbolY.push({
            value: a,
            symbol: 'rect',
            symbolSize: [15, 3],
            symbolOffset: [0, -5],
            symbolPosition: 'end',

          })
        } else {
          symbolY.push({
            value: a,
            symbol: 'rect',
            symbolSize: [15, 3],
            symbolOffset: [0, -1],
            symbolPosition: 'end',

          })
        }
      })
      this.charts.performanceOee.setOption({
        xAxis: {
          data: arrX,
        },
        series: [{
          data: maxArr
        },
        {
          data: arrY
        },
        { //顶部的白色横杠
          data: symbolY,
        },
        ]
      });
    },
    //组装良率趋势 getZzOeeData
    getZzOeeData() {
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      let arrX = []
      let arrY = []
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))
      })
      arrY = [95, 94, 95, 93, 96, 94, 95] ///////
      let maxY = 100
      let maxArr = []
      arrY.forEach(a => {
        maxArr.push(maxY)
      })
      let symbolY = []
      arrY.forEach(a => {
        if (a > 0) {
          symbolY.push({
            value: a,
            symbol: 'rect',
            symbolSize: [15, 3],
            symbolOffset: [0, -5],
            symbolPosition: 'end',

          })
        } else {
          symbolY.push({
            value: a,
            symbol: 'rect',
            symbolSize: [15, 3],
            symbolOffset: [0, -1],
            symbolPosition: 'end',

          })
        }
      })
      this.charts.ZzOee.setOption({
        xAxis: {
          data: arrX,
        },
        series: [{
          data: maxArr
        },
        {
          data: arrY
        },
        { //顶部的白色横杠
          data: symbolY,
        },
        ]
      });
    },
    getOeeData() {
      if (timerOee) {
        clearTimeout(timerOee)
      }
      timerOee = setTimeout(() => {
        this.getOeeData()
      }, durationTime0)
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      // let url = "/api/PerfAnalysis/getEqOeeStatistic?beginDateTime=" + start + "&endDateTime=" +
      // 	end + "&eqId=0"
      // this.$http
      // 	.post(url)
      // 	.then(res => {
      // 		if (this.$isApiSuccess(res)) {
      // 			let result0 = this.$getApiData(res)
      // 			let dataList = result0.DailyOee
      let arrX = []
      let arrY = [60, 78, 62, 78, 80, 78, 74] //假数据
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))
        // let arr = dataList.filter(a => {
        // 	return moment(a.Day).format("YYYY-MM-DD") == item
        // })
        // let numAll = 0
        // arr.forEach(a => {
        // 	numAll = numAll + parseFloat((100 * a.OeeRate).toFixed(1))
        // })
        // let avg = arr.length == 0 ? 0 : numAll / arr.length
        // arrY.push(parseFloat(avg.toFixed(1)))
      })
      this.charts.oee.setOption({
        xAxis: {
          data: arrX,
        },
        series: [{
          data: arrY
        }]
      });

      // 	}
      // })
    },
    getOeeData1() {
      if (timerOee1) {
        clearTimeout(timerOee1)
      }
      timerOee1 = setTimeout(() => {
        this.getOeeData1()
      }, durationTime0)
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      // let url = "/api/PerfAnalysis/getEqOeeStatistic?beginDateTime=" + start + "&endDateTime=" +
      // 	end + "&eqId=0"
      // this.$http
      // 	.post(url)
      // 	.then(res => {
      // 		if (this.$isApiSuccess(res)) {
      // 			let result0 = this.$getApiData(res)
      // 			let dataList = result0.DailyOee
      let arrX = []
      let arrY = [70, 88, 62, 88, 90, 88, 74] //假数据
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))
        // let arr = dataList.filter(a => {
        // 	return moment(a.Day).format("YYYY-MM-DD") == item
        // })
        // let numAll = 0
        // arr.forEach(a => {
        // 	numAll = numAll + parseFloat((100 * a.OeeRate).toFixed(1))
        // })
        // let avg = arr.length == 0 ? 0 : numAll / arr.length
        // arrY.push(parseFloat(avg.toFixed(1)))
      })
      this.charts.oee1.setOption({
        xAxis: {
          data: arrX,
        },
        series: [{
          data: arrY
        }]
      });

      // 	}
      // })
    },
    refreshDefectPareto() {
      const end = this.todayStr
      const start = this.$moment(end).add(-1, 'months').format('YYYY-MM-DD')
      const sortFilter = {
        sortConditions: [{
          FieldName: 'InspOrderDate',
          Operator: 'DESC'
        }],
        pageCondition: {
          PageIndex: 1,
          PageSize: 9999
        },
        filterConditions: [{
          FieldName: 'InspOrderDate',
          FieldValues: [start],
          Operator: 'IsGreaterThanOrEqaulTo'
        }, {
          FieldName: 'InspOrderDate',
          FieldValues: [this.$moment(end).add(1, 'day').format('YYYY-MM-DD')],
          Operator: 'IsLessThan'
        }, {
          FieldName: 'InspType',
          FieldValues: [1300],
          Operator: 'Equals'
        }]
      }
      return this.$http.post('/api/QualityMgmt/GetInspOrderDefectDetails', JSON.stringify(
        sortFilter)).then(res => {
          if (!this.$isApiSuccess(res)) {
            this.TotalAllNum = 0
            this.renderQualityChart([])
            return
          }
          const raw = this.$getApiData(res)
          let collection = []
          if (Array.isArray(raw)) {
            collection = raw
          } else if (raw) {
            collection = raw.Collection || raw.Items || raw.List || []
          }
          const map = new Map()
          collection.forEach(item => {
            const name = item.DefectCode + '-' + item.DefectName || item.DefectCode || String(item
              .DefectId != null ? item.DefectId : '-')
            const key = item.DefectId != null ? item.DefectId : (item.DefectCode ||
              name)
            const qty = Number(item.Quantity != null ? item.Quantity : item.Qty) || 0
            if (!map.has(key)) {
              map.set(key, {
                name,
                num: 0
              })
            }
            map.get(key).num += qty
          })
          const list = Array.from(map.values()).sort((a, b) => b.num - a.num)
          const totalAll = list.reduce((s, i) => s + i.num, 0)
          const data0 = list.slice(0, 5)
          this.TotalAllNum = totalAll
          this.renderQualityChart(data0)
        }).catch(() => {
          this.TotalAllNum = 0
          this.renderQualityChart([])
        })
    },
    initQualityChart() {
      this.refreshDefectPareto()
    },
    renderQualityChart(data0) {
      data0 = data0 || []
      let maxY = 0
      let dataX = []
      let dataY1 = []
      let dataY2 = []
      let dataPercent = []
      let total = 0
      data0.forEach((item, index) => {
        if (maxY < item.num) {
          maxY = item.num
        }
        total = total + item.num
        dataX.push(item.name)
        dataY1.push(item.num)
        let num0 = 0
        for (let i = 0; i < index + 1; i++) {
          num0 = num0 + data0[i].num
        }
        dataPercent.push(num0)
      })
      this.TotalNum = total
      data0.forEach((item, index) => {
        let percent = total == 0 ? 0 : parseFloat(((dataPercent[index] / total) * 100)
          .toFixed(0))
        let percent1 = total == 0 ? 0 : parseFloat(((dataPercent[index] / total) * 100)
          .toFixed(2))
        let percent2 = total == 0 ? 0 : parseFloat(((item.num / total) * 100).toFixed(2))
        this.$set(item, 'percent1', percent1)
        this.$set(item, 'percent2', percent2)
        dataY2.push(percent)
      })
      this.topList = data0
      if (maxY <= 0) {
        maxY = 1
      }
      const chartNode = this.getChartRef('qualityChart');
      if (!chartNode || !chartNode.init) return;
      let options = {
        animation: false,
        grid: {
          top: '12%',
          left: '3%',
          right: '4%',
          bottom: '8%',
          containLabel: true
        },
        xAxis: [{
          type: 'category',
          axisLabel: {
            color: this.$store.state.getTextColor,
            margin: 12,
            fontSize: this.$store.state.xAxisLabelSize,
            rotate: 15,
            formatter: function (value) {
              return value
            }
          },
          data: dataX,
        }],
        yAxis: [{
          type: 'value',
          name: '',
          min: 0,
          max: 100,
          position: 'right',
          alignTicks: true,
          offset: 0,
          splitLine: false,
          axisLine: {
            show: true,
            lineStyle: {
              color: this.$store.state.getTextColor
            }
          },
          axisLabel: {
            color: this.$store.state.getTextColor,
            fontSize: this.$store.state.yAxisLabelSize,
            formatter: '{value}%'
          }
        },
        {
          type: 'value',
          name: '数量',
          max: 1.5 * maxY,
          min: 0,
          minInterval: 1,
          position: 'left',
          alignTicks: true,
          splitLine: false,
          axisLine: {
            show: true,
            lineStyle: {
              color: this.$store.state.getTextColor
            }
          },
          axisLabel: {
            color: this.$store.state.getTextColor,
            fontSize: this.$store.state.yAxisLabelSize,
            formatter: function (value) {
              return parseInt(value.toFixed(0));
            }
          },
        }
        ],
        series: [{
          name: '',
          type: 'line',
          yAxisIndex: 0,
          label: {
            show: true,
            fontSize: 19,
            position: 'top',
            color: this.currentSkin == 1 ? '#ffffff' : '#000000',
            textBorderWidth: 0,
            textBorderColor: 'transparent',
            textShadowBlur: 0,
            textShadowColor: 'transparent',
            formatter: function (params) {
              if (params.value == null) {
                return ''
              }
              return parseFloat(Number(params.value).toFixed(0)) + '%'
            }
          },
          symbol: 'rect',
          symbolSize: 6,
          itemStyle: {
            borderWidth: 2,
            borderColor: '#0000ff',
            color: '#0000ff'
          },
          lineStyle: {
            color: '#0000ff',
          },
          data: dataY2
        }, {
          name: '',
          type: 'bar',
          yAxisIndex: 1,
          label: {
            show: true,
            color: '#e80000',
            fontSize: 19,
            position: 'top',
          },
          barWidth: '50%',
          itemStyle: {
            borderColor: '#666',
            borderWidth: 1,
            color: function (params) {
              return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                offset: 0,
                color: colorList1[params.dataIndex]
              },
              {
                offset: 1,
                color: colorList2[params.dataIndex]
              }
              ])
            },
            borderRadius: [1, 1, 1, 1]
          },
          data: dataY1
        },]
      }
      if (this.updateSizedChart('qualityChart', 'quality', options)) {
        return
      }
      this.initSizedChart('qualityChart', 'quality', options)
    }

  }
};
</script>
<style lang="less">
	@import '@/common/css/skin.less';
</style>
<style scoped>
	.kpi-title {
		position: absolute !important;
		top: 18px;
	}

	.kpi-card {
		padding-top: 40px !important;
	}

	.state-block-container {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 18px;
	}

	.state-block-item {
		padding: 15px 0;
		width: 155px;
		color: #fff;
		font-size: 14px;
		font-weight: normal;
		text-align: center;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
	}

	.state-block-num {
		width: 100%;
		font-size: 18px;
		overflow: hidden;
		font-weight: bold;
	}

	.state-block-item-blue {
		background-color: #4496ff;
	}

	.state-block-item-green {
		background-color: #75bd42;
	}

	.state-block-item-red {
		background-color: #ff5757;
	}

	.state-block-item-gray {
		background-color: #909090;
	}

	.state-block-item-purple {
		background-color: #7a5fee;

	}

	.state-block-item-green1,
	.action-green {
		background-color: #30c177;

	}

	.state-block-item-orange,
	.action-orange {
		background-color: #fe9d3e;
	}

	.state-block-item-gray1,
	.action-gray {
		background-color: #595f72;
		color: #fff;
	}

	.list-container {
		position: relative;
		width: 100%;
		height: 790px;
		overflow: hidden;
	}

	.list-item {
		padding: 12px 10px;
		position: relative;
		margin-top: 12px;
		font-weight: normal;
		font-size: 15px;
		background-color: #e1e4ef;
	}

	.list-no {
		padding: 2px 0;
		width: calc(100% - 50px);
		overflow: hidden;
		font-weight: bold;
	}

	.list-type {
		position: absolute;
		right: 10px;
		top: 10px;
		border: 1px solid #4496ff;
		border-radius: 4px;
		font-size: 13px;
		color: #4496ff;
		box-sizing: border-box;
		width: 48px;
		text-align: center;
	}

	.list-result {
		border-radius: 4px;
		width: 48px;
		text-align: center;
		font-size: 13px;
		color: #fff;
	}

	.list-result-green {
		background-color: #30c177;
	}

	.list-result-red {
		background-color: #ff5757;
	}

	.list-text {
		position: relative;
		padding: 2px 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.table-row {
		line-height: 25PX;
	}

	.table-head {
		height: 40px;
	}

	.table-col-value {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.chart-content-yield {
		padding-bottom: 2px !important;
		padding-top: 4px !important;
	}

	/* flex:1 + height:0 强制占满剩余高度，避免绝对定位子图把父级撑成内容高度 */
	.quality-chart-content {
		flex: 1;
		height: 0;
		min-height: 0;
		padding-bottom: 0 !important;
	}

	.quality-table-out {
		padding-top: 0;
		height: 45%;
		flex-shrink: 0;
		overflow: hidden;
	}

	.goodrate-chart-content {
		flex: 1;
		height: 0;
		min-height: 0;
	}

	.chart-canvas-wrap {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		width: 100%;
		height: 100%;
	}

	.chart-content ::v-deep .lime-echart {
		position: absolute !important;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		width: 100% !important;
		height: 100% !important;
	}
</style>
<style lang="less">
	// 深色模式
	.screen-wrapper-1 {
		.main-content {
			padding-top: 12px !important;
		}

		.list-item {
			background-color: #47476b;
		}

	}
</style>