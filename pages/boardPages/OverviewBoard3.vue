<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board :boardName="boardName" :data-updated-at="dataUpdatedAt"></header-board>
			<view class="main-content main-content-col">
				<view class="main-content-top">
				<view class="left-panel" style="margin-right: 6px;width: 250px;">
					<view class='chart-icon' style="left: -75%;">
						<image :src="chartIcon" style="width:100%;height:4px;"></image>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex:1;">
						<view class="kpi-title">生产达成率</view>
						<view :class="['kpi-value']"
							:style="{color: getKpiNumColor(KpiObj.ProdAchvRate, getColorProdAchvRate)}">
							{{KpiObj.ProdAchvRate}}%
							<text :class="['trend',KpiObj.ProdAchvRateTrendColor]">
								{{KpiObj.ProdAchvRateTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.ProdAchvRateTrend=='up'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本月平均: </text> <text
								:style="{color: getKpiNumColor(KpiObj.ProdAchvRateAvg, getColorProdAchvRate)}">{{KpiObj.ProdAchvRateAvg}}%</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex:1;">
						<view class="kpi-title">生产准时率</view>
						<view :class="['kpi-value']"
							:style="{color: getKpiNumColor(KpiObj.ProdOnTimeRate, getColorProdOnTimeRate)}">
							{{KpiObj.ProdOnTimeRate}}%
							<text :class="['trend',KpiObj.ProdOnTimeRateTrendColor]">
								{{KpiObj.ProdOnTimeRateTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.ProdOnTimeRateTrend=='up'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本月平均: </text> <text
								:style="{color: getKpiNumColor(KpiObj.ProdOnTimeRateAvg, getColorProdOnTimeRate)}">{{KpiObj.ProdOnTimeRateAvg}}%</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex:1;" v-if="isProdKpiBoard">
						<view class="kpi-title">人均时产能</view>
						<view :class="['kpi-value']">
							{{KpiObj.Upph ? $safeFormatNumber(KpiObj.Upph) : 0}}
							<text :class="['trend',KpiObj.UpphTrendColor]">
								{{KpiObj.UpphTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.UpphTrend=='up'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本月平均: </text> <text>{{KpiObj.UpphAvg}}</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex:1;" v-else>
						<view class="kpi-title">平均故障间隔(MTBF)</view>
						<view :class="['kpi-value']"
							:style="{color: getKpiNumColor(KpiObj.Mtbf, getColorMtbf)}">
							{{KpiObj.Mtbf}}
							<text :class="['trend',KpiObj.MtbfTrendColor]">
								{{KpiObj.MtbfTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.MtbfTrend=='up'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本月平均: </text> <text
								:style="{color: getKpiNumColor(KpiObj.MtbfAvg, getColorMtbf)}">{{KpiObj.MtbfAvg}}</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex:1;margin-bottom: 0;" v-if="isProdKpiBoard">
						<view class="kpi-title">每小时产出件数</view>
						<view :class="['kpi-value']">
							{{KpiObj.Pph ? $safeFormatNumber(KpiObj.Pph) : 0}}
							<text :class="['trend',KpiObj.PphTrendColor]">
								{{KpiObj.PphTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.PphTrend=='up'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本月平均: </text> <text>{{KpiObj.PphAvg}}</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex:1;margin-bottom: 0;" v-else>
						<view class="kpi-title">平均修复时间(MTTR)</view>
						<view :class="['kpi-value']"
							:style="{color: getKpiNumColor(KpiObj.Mttr, getColorMttr)}">
							{{KpiObj.Mttr}}
							<text :class="['trend',KpiObj.MttrTrendColor]">
								{{KpiObj.MttrTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.MttrTrend=='up'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本月平均: </text> <text
								:style="{color: getKpiNumColor(KpiObj.MttrAvg, getColorMttr)}">{{KpiObj.MttrAvg}}</text>
						</view>
					</view>
				</view>

				<view class="right-panel">
					<view class="kpi-card monitor-card" style="justify-content: flex-start;flex:1;margin-bottom:0;position: relative;">
						<view class="kpi-title monitor-title">
							<text>生产监控</text>
							<view class="state-num-container">
								<view class="state-num-item state-num-item-wo-200">
									<view class="state-num-name">待生产：{{ WaitingNum }}</view>
								</view>
								<view class="state-num-item state-num-item-wo-210">
									<view class="state-num-name">进行中：{{ RunningNum }}</view>
								</view>
								<view class="state-num-item state-num-item-wo-220">
									<view class="state-num-name">已挂起：{{ SuspendNum }}</view>
								</view>
							</view>
							<view class="roll-progress-wrap" v-show="showRollProgress">
								<view class="roll-progress">
									<view class="roll-progress-fill" :style="{width: rollProgress + '%'}">
										<view class="roll-progress-dot"></view>
									</view>
								</view>
								<text class="roll-countdown">{{ rollRemainSec }}s</text>
							</view>
						</view>
						<view class="table-out" style="padding-top: 0;height: calc(100% - 38px);overflow: hidden;display:flex;flex-direction:column;min-height:0;">
							<view class='table-head'>
								<view class='table-col' style="flex:0.5">序号</view>
								<view class='table-col' style="flex:1.4">ERP工单号</view>
								<view class='table-col' style="flex:1.1">产品</view>
								<view class='table-col' style="flex:0.6">状态</view>
								<view class='table-col' style="flex:0.9">生产中心</view>
								<view class='table-col' style="flex:0.9">计划开始</view>
								<view class='table-col' style="flex:0.9">计划完成</view>
								<view class='table-col' style="flex:0.9">预计完成</view>
								<view class='table-col' style="flex:1.4">实际 / 理论产能</view>
								<view class='table-col' style="flex:1.9">良品数 / 报工数 / 目标量</view>
							</view>
							<view class="table-body" v-show="displayList.length>0">
								<view class="table-row" v-for="(item,index) in displayList" :key="index">
									<view class="table-col" style="flex:0.5">{{ (startIndex + index) % WorkOrderList.length + 1 }}</view>
									<view class="table-col table-col-left" style="flex:1.4">{{item.MfgOrderNo}}</view>
									<view class="table-col table-col-left" style="flex:1.1;display:block;">{{item.ProductCode}}</view>
									<view class="table-col" style="flex:0.6">
										<text class="status-text" :style="{color: item.statusColor}">{{item.statusName}}</text>
									</view>
									<view class="table-col  table-col-left" style="flex:0.9;display:block;">{{item.WorkCenterName}}</view>
									<view class="table-col" style="flex:0.9">{{fmtShort(item.PlanStartAt)}}</view>
									<view class="table-col" style="flex:0.9">{{fmtShort(item.PlanEndAt)}}</view>
									<view class="table-col" style="flex:0.9">
										<view :class="['cell-tag', 'cell-tag-date', item.isEstOverdue ? 'cell-tag-overdue' : '']">
											{{fmtShort(item.EstCompleteAt)}}
										</view>
									</view>
									<view class="table-col" style="flex:1.4">
										<view :class="['cell-tag', 'cell-tag-metric', item.perfLevel]">{{item.perfText}}</view>
									</view>
									<view class="table-col yield-col" style="flex:1.9;">
										<view class="yield-bar-wrap">
											<view class="yield-bar-bg">
												<view class="yield-bar-fill" :class="item.qualityLevel"
													:style="{width: (item.Percent || 0) + '%'}"></view>
											</view>
											<text class="yield-bar-text">{{item.yieldText}}</text>
										</view>
									</view>
								</view>
							</view>
							<view v-show="displayList.length==0" class='no-data-chart' style="position:relative;height:120px;">暂无数据</view>
						</view>
					</view>
				</view>
				</view>

				<view class="chart-row chart-row-full" style="flex:1;margin-top:12px;">
					<view class="chart-box">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>生产达成率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="achvChart"></l-echart>
						</view>
					</view>
					<view class="chart-box">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>首件合格率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="faprChart"></l-echart>
						</view>
					</view>
					<view class="chart-box">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>巡检合格率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="patrolChart"></l-echart>
						</view>
					</view>
					<view class="chart-box" style="margin-right: 0;" v-if="isStampOrInjectBoard">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>稼动率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="oeeChart"></l-echart>
						</view>
					</view>
					<view class="chart-box" style="margin-right: 0;" v-else>
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>FQC合格率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="fqcChart"></l-echart>
						</view>
					</view>
				</view>
			</view>
			<swiperNotice @visibleSubtitle="setVisibleSubtitle"></swiperNotice>
		</view>
	</view>
</template>

<script>
let timer0;
let timerDevice;
let timerOee;
let timerOutPut;
let timerAlarm;
let timerDefectType;
let timerPeriod;
let timerDaily;
let timerWorkOrder;
import moment from "@/common/js/moment.js"
import {
  createBoardPoll
} from '@/common/js/boardPoll.js'
let logImg = require("@/common/images/JinLian.png")
// let logImg = require("../common/images/HMD.png")
let backLine = require("@/common/images/icon9.png")
let backImg = require("@/common/images/icon8.png")
let chartIcon = require("@/common/images/icon7.png")
let green0Icon = require("@/common/images/green0.png")
let red0Icon = require("@/common/images/red0.png")
let yellow0Icon = require("@/common/images/yellow0.png")

let img1 = require("@/common/images/eq1.png")
let img2 = require("@/common/images/eq2.png")
import * as echarts from 'echarts';
const colorList = ['#3b82f6', '#fe69b8', '#ffd23e', '#afb6c8', '#55dc79', '#8b5cf6', '#c23531', '#00ff00', '#55007f',
  '#d48265',
  '#91c7ae', '#749f83', '#ca8622', '#bda29a', '#c4ccd3', '#224c90', '#ff5500', '#ffff00', '#55ffff', '#6e7074',
  '#546570',
];
let barBackDark = "#47476b"
let barBackLight = "#e1e4ef"
export default {
  name: 'Dashboard',
  data() {
    return {
      loadingDevice: true,
      startIndex: 0,
      // 定时器引用
      timer: null,
      progressTimer: null,
      rollStartAt: 0,
      rollProgress: 0,
      showRollProgress: false,
      // 轮播间隔（毫秒）
      intervalDevice: 15 * 1000,
      AlarmList: [],
      chartIcon: chartIcon,
      green0Icon: green0Icon,
      red0Icon: red0Icon,
      yellow0Icon: yellow0Icon,
      backLine: backLine,
      backImg: backImg,
      logImg: logImg,
      showPage: false,
      scaleStyle: 'transform: translate(-50%, -50%) scale(1, 1);', // 初始强制为1，防止图表变小
      currentTime0: '',
      currentTime1: "",
      timer: null,
      charts: {},
      tabs: {
        oee: 'day',
        output: 'day',
        energy: 'day'
      },

      kpiList: [{
        title: '综合效率 (OEE)',
        value: '78.6%',
        trendDirection: 'up',
        trendValue: '+2.3%',
        target: '90%',
        isError: false
      },
      {
        title: '今日产量',
        value: '-',
        // trendDirection: 'up',
        // trendValue: '+12.5%',
        trendDirection: '',
        trendValue: '',
        target: '350 (85.7%)',
        isError: false
      },
      {
        title: '单件能耗',
        value: '3.2kWh',
        trendDirection: 'down',
        trendValue: '-0.1kWh',
        target: '≤ 3.5kWh',
        isError: false
      },
      {
        title: '当前报警',
        value: '3',
        trendDirection: 'down',
        trendValue: '-2',
        target: '2个需立即处理',
        isError: true
      },
      {
        title: '计划达成率',
        value: '92.5%',
        trendDirection: 'up',
        trendValue: '+2.8%',
        target: '本周平均: 89.7%',
        isError: false
      }
      ],
      deviceList: [],
      WorkOrderList: [],
      currentSkin: 2, //1 深色 ；2 浅色
      boardName: "",
      showSubtitle: false,
      AreaList: [],
      AreaCode: '',
      AreaId: "",
      KpiObj: {},
      useKpiMockData: false,
      kpiCodeMap: {
        ProdAchvRate: 'ProdAchvRate', // 生产达成率
        ProdOnTimeRate: 'ProdOnTimeRate', // 生产准时率
        Mtbf: 'Mtbf',
        Mttr: 'Mttr',
        Upph: 'Upph', // 人均时产能（手工/开关/轨道等）
        Pph: 'Pph', // 每小时产出件数
        Ope: 'Ope', // 生产综合效率（30天趋势）
        Fapr: 'Fapr', // 首件合格率
        Ppr: 'Ppr', // 过程合格率
        Oee: 'Oee' // 稼动率
      },
      WaitingNum: 0,
      RunningNum: 0,
      SuspendNum: 0,
      FinishNum: 0,
      dataUpdatedAt: '',
      todayStr: '',
      serverNow: '',
    };
  },
  computed: {
    isProdKpiBoard() {
      return ['ShouGongTotal', 'ShouGongZiDongTotal', 'KaiGuanTotal', 'GuiDaoTotal'].indexOf(this
        .boardName) > -1
    },
    // 冲压五金 / 注塑：第四块为稼动率；其余看板第四块为 FQC 合格率
    isStampOrInjectBoard() {
      return ['ChongYaWuJinTotal', 'ZhuSuTotal'].indexOf(this.boardName) > -1
    },
    displayList() {
      const len = this.WorkOrderList.length;
      const pageSize = 9;
      if (len <= pageSize) {
        return this.WorkOrderList;
      }
      const result = [];
      for (let i = 0; i < pageSize; i++) {
        const targetIndex = (this.startIndex + i) % len;
        result.push(this.WorkOrderList[targetIndex]);
      }
      return result;
    },
    rollRemainSec() {
      const remain = Math.ceil((100 - this.rollProgress) / 100 * (this.intervalDevice / 1000))
      return remain <= 0 ? 0 : remain
    }
  },
  onLoad(option) {
    this.boardName = option.name
    this.AreaCode = option.AreaCode
    this._pollDaily = createBoardPoll(() => this.$store.state.dailyTime, {
      onSuccess: () => this.touchDataUpdatedAt()
    })
    this._pollPeriod = createBoardPoll(() => this.$store.state.PeriodTime, {
      onSuccess: () => this.touchDataUpdatedAt()
    })
    this._pollDevice = createBoardPoll(() => this.$store.state.EqTime, {
      onSuccess: () => this.touchDataUpdatedAt()
    })
    this._pollWorkOrder = createBoardPoll(() => this.$store.state.WorkOrderTime, {
      onSuccess: () => this.touchDataUpdatedAt()
    })
  },
  mounted() {
    uni.showLoading({})
    this.currentSkin = uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2

    // 使用严谨的渲染顺序：先恢复比例1:1加载图表，再进行自适应拉伸
    this.$nextTick(() => {
      this.reRenderScaleAndCharts();
    });

    // 监听屏幕尺寸变化
    uni.onWindowResize(this.reRenderScaleAndCharts);
    uni.$on("changeSkin", e => {
      this.currentSkin = e
      this.updateSkin()
    })
  },
  beforeUnmount() {
    uni.$off('changeSkin')
    this.stopRolling();

  },
  beforeDestroy() {
    this.stopRolling();
    uni.offWindowResize(this.reRenderScaleAndCharts);
    Object.values(this.charts).forEach(chart => chart && chart.dispose());

  },
  methods: {
    // 左侧 KPI 数值按阈值着色（深色 / 浅色均生效）
    getKpiNumColor(value, colorFn) {
      return value || value === 0 ? colorFn(value) : (this.currentSkin == 1 ? '#f5f5f5' : '#000')
    },
    // 生产达成率 / 生产准时率：>=92 绿；[85, 92) 黄；<85 红
    getColorProdAchvRate(value) {
      if (value >= 92) return '#07a16e'
      if (value >= 85) return '#e6be38'
      return '#ff4b54'
    },
    getColorProdOnTimeRate(value) {
      return this.getColorProdAchvRate(value)
    },
    // MTBF(h)：>=500 绿；[200, 500) 黄；<200 红
    getColorMtbf(value) {
      if (value >= 500) return '#07a16e'
      if (value >= 200) return '#e6be38'
      return '#ff4b54'
    },
    // MTTR(min)：<=30 绿；(30, 60] 黄；>60 红
    getColorMttr(value) {
      if (value <= 30) return '#07a16e'
      if (value <= 60) return '#e6be38'
      return '#ff4b54'
    },
    //综合效率（趋势图用）：>=110 绿；[90, 110) 黄；<90 红
    getColorOpe(value) {
      if (value >= 110) return '#07a16e'
      if (value >= 90) return '#e6be38'
      return '#ff4b54'
    },
    //稼动率：>=85 绿；[60, 85) 黄；<60 红
    getColorOee(value) {
      if (value >= 85) return '#07a16e'
      if (value >= 60) return '#e6be38'
      return '#ff4b54'
    },
    getArea() {
      if (!this.AreaCode) {
        return
      }
      this.$http.post("/api/FactoryModel/GetAreaList", "{}").then(res => {
        if (this.$isApiSuccess(res)) {
          let result = this.$getApiData(res).Collection
          this.AreaList = result
          let areaList = this.AreaCode.split(",")
          let list = this.AreaList.filter(a => {
            return areaList.indexOf(a.AreaCode) > -1
          })
          if (list.length == 0) {
            uni.hideLoading()
            return
          } else {
            this.AreaId = list.map(a => {
              return a.AreaId
            })
            this.getAreaDailyKpi()
            this.getTrend30()
            this.getWorkOrders(1)
          }
        } else {
          uni.hideLoading({})
        }
      })
    },
    getChangePercent(val0, val1) { //val0今日 ，val1本月平均
      let p = val1 == 0 ? 0 : parseFloat(((val0 - val1) / val1 * 100).toFixed(2))
      return p
    },
    queryIndicatorCube(query) {
      return this.$http.post('/api/PerfAnalysis/QueryIndicatorCube', JSON.stringify(query)).then(res => {
        if (this.$isApiSuccess(res)) {
          return this.$getApiData(res) || []
        }
        return []
      }).catch(() => [])
    },
    cubeValueToPercent(value, capAt100 = true) {
      if (value === undefined || value === null || value === '') {
        return null
      }
      let n = Number(value)
      if (isNaN(n)) {
        return null
      }
      n = parseFloat(n.toFixed(2))
      if (capAt100 && n > 100) {
        return 100
      }
      return n
    },
    pickCubePercent(list, capAt100 = true) {
      if (!list || !list.length) {
        return null
      }
      const vals = list.map(a => this.cubeValueToPercent(a.IndicatorValue, capAt100)).filter(v => v !== null)
      if (!vals.length) {
        return null
      }
      const sum = vals.reduce((s, v) => s + v, 0)
      return parseFloat((sum / vals.length).toFixed(2))
    },
    avgNums(arr) {
      const vals = (arr || []).filter(v => v !== null && v !== undefined)
      if (!vals.length) {
        return 0
      }
      const sum = vals.reduce((s, v) => s + v, 0)
      return parseFloat((sum / vals.length).toFixed(2))
    },
    pickCubeRaw(list) {
      if (!list || !list.length) {
        return null
      }
      const vals = list.map(a => {
        const n = Number(a.IndicatorValue)
        return isNaN(n) ? null : parseFloat(n.toFixed(2))
      }).filter(v => v !== null)
      if (!vals.length) {
        return null
      }
      const sum = vals.reduce((s, v) => s + v, 0)
      return parseFloat((sum / vals.length).toFixed(2))
    },
    fmtCubeDay(dimDay) {
      if (!dimDay) {
        return ''
      }
      return this.$moment(dimDay).format('YYYY-MM-DD')
    },
    // cur=当天；avg=本月；trendChange=今日相对本月平均
    applyKpiTrend(field, cur, avg, trendChange, lowerBetter = false) {
      this.$set(this.KpiObj, field, cur)
      this.$set(this.KpiObj, field + 'Avg', avg)
      const change = trendChange == null ? 0 : Number(trendChange)
      let trendValue = 0
      let trendColor = 'green'
      let trend = 'up'
      if (lowerBetter) {
        if (change <= 0) {
          trend = 'down'
          trendValue = -change
          trendColor = 'green'
        } else if (change > 0 && change < 3) {
          trend = 'up'
          trendValue = change
          trendColor = 'yellow'
        } else {
          trend = 'up'
          trendValue = change
          trendColor = 'red'
        }
      } else {
        if (change >= 0) {
          trend = 'up'
          trendValue = change
          trendColor = 'green'
        } else if (change < 0 && change > -3) {
          trend = 'down'
          trendValue = -change
          trendColor = 'yellow'
        } else {
          trend = 'down'
          trendValue = -change
          trendColor = 'red'
        }
      }
      this.$set(this.KpiObj, field + 'Trend', trend)
      this.$set(this.KpiObj, field + 'TrendValue', parseFloat(Number(trendValue).toFixed(2)))
      this.$set(this.KpiObj, field + 'TrendColor', trendColor)
    },
    queryCubeAreas(code, timeGranularity, areaIds, beginDate, endDate) {
      return Promise.all(areaIds.map(areaId => this.queryIndicatorCube({
        IndicatorCode: code,
        TimeGranularity: timeGranularity,
        SpaceGranularity: 20, // Area
        DimArea: areaId,
        BeginDate: beginDate + ' 00:00:00',
        EndDate: endDate + ' 23:59:59'
      })))
    },
    ensureServerToday() {
      return this.$fetchServerNow().then(serverNow => {
        this.serverNow = serverNow
        this.todayStr = this.$moment(serverNow).format('YYYY-MM-DD')
        return this.todayStr
      })
    },
    // 左侧：当天值 + 本月平均；箭头=今日 vs 本月平均
    loadLeftKpi(field, code, areaIds, isPercent, lowerBetter = false) {
      if (!code) {
        this.applyKpiTrend(field, 0, 0, 0, lowerBetter)
        return Promise.resolve()
      }
      const today = this.todayStr
      const monthStart = this.$moment(today).startOf('month').format('YYYY-MM-DD')
      const pick = (list) => isPercent ? this.pickCubePercent(list, field !== 'Ope') : this.pickCubeRaw(list)

      return Promise.all([
        this.queryCubeAreas(code, 40, areaIds, today, today), // Day 当天
        this.queryCubeAreas(code, 20, areaIds, monthStart, today) // Month 本月
      ]).then(([dayLists, monthLists]) => {
        const dayVal = this.avgNums(dayLists.map(pick))
        const monthVal = this.avgNums(monthLists.map(pick))
        const momChange = this.getChangePercent(dayVal, monthVal)
        this.applyKpiTrend(field, dayVal, monthVal, momChange, lowerBetter)
      })
    },
    getAreaDailyKpi() {
      const areaIds = Array.isArray(this.AreaId) ? this.AreaId : (this.AreaId ? [this.AreaId] : [])
      if (!areaIds.length) {
        return
      }
      if (!this._pollDaily || !this._pollDaily.begin()) {
        return
      }
      const map = this.kpiCodeMap || {}
      const done = (ok) => this._pollDaily.finish(ok, () => this.getAreaDailyKpi())

      if (this.useKpiMockData) {
        this.applyKpiTrend('ProdAchvRate', 96, 94, 2.1)
        this.applyKpiTrend('ProdOnTimeRate', 93, 91, 1.5)
        if (this.isProdKpiBoard) {
          this.applyKpiTrend('Upph', 85, 80, 6.3)
          this.applyKpiTrend('Pph', 120, 110, 9.1)
        } else {
          this.applyKpiTrend('Mtbf', 620, 540, 8)
          this.applyKpiTrend('Mttr', 25, 28, -5, true)
        }
        done(true)
        return
      }

      this.ensureServerToday().then(() => {
        const leftReqs = [
          this.loadLeftKpi('ProdAchvRate', map.ProdAchvRate, areaIds, true, false),
          this.loadLeftKpi('ProdOnTimeRate', map.ProdOnTimeRate, areaIds, true, false)
        ]
        if (this.isProdKpiBoard) {
          leftReqs.push(this.loadLeftKpi('Upph', map.Upph, areaIds, false, false))
          leftReqs.push(this.loadLeftKpi('Pph', map.Pph, areaIds, false, false))
        } else {
          leftReqs.push(this.loadLeftKpi('Mtbf', map.Mtbf, areaIds, false, false))
          leftReqs.push(this.loadLeftKpi('Mttr', map.Mttr, areaIds, false, true))
        }
        return Promise.all(leftReqs)
      }).then(() => {
        done(true)
      }).catch(() => {
        done(false)
      })
    },
    loadTrendByCode(code, areaIds, start, end, isPercent = true) {
      const days = this.$getDaysBetween(start, end)
      if (!code) {
        return Promise.resolve(days.map(() => 0))
      }
      return this.queryCubeAreas(code, 40, areaIds, start, end).then(lists => {
        return days.map(day => {
          const vals = lists.map(list => {
            const rows = (list || []).filter(a => this.fmtCubeDay(a.DimDay) === day)
            if (!rows.length) {
              return null
            }
            if (isPercent) {
              return this.pickCubePercent(rows, code !== 'Ope')
            }
            return this.pickCubeRaw(rows)
          })
          return this.avgNums(vals)
        })
      })
    },
    // InspType: 1000首件 / 1100巡检 / 1300FQC；OrderStatus 可逗号分隔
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
        if (!this.$isApiSuccess(res)) return []
        const raw = this.$getApiData(res)
        if (Array.isArray(raw)) return raw
        return (raw && (raw.Collection || raw.Items || raw.List)) || []
      }).catch(() => [])
    },
    mergeInspLists(lists) {
      const merged = []
      const seen = {}
      ;(lists || []).forEach(arr => {
        ;(arr || []).forEach(row => {
          const id = row && row.InspOrderId
          if (id != null) {
            if (seen[id]) return
            seen[id] = true
          }
          merged.push(row)
        })
      })
      return merged
    },
    // byQty=true：ΣQualifiedQty/ΣQty（FQC）；否则按单 InspResult==1（首件/巡检）
    loadInspTrendByType(inspType, areaIds, start, end, byQty = false) {
      const days = this.$getDaysBetween(start, end)
      // 110=已判定，200=已完成，都要计入合格率
      const tasks = (areaIds || []).map(id => this.fetchInspOrderPage(inspType, id, start, end, '110,200'))
      return Promise.all(tasks).then(groups => {
        const list = this.mergeInspLists(groups)
        return days.map(day => {
          const rows = list.filter(a => this.$moment(a.InspOrderDate).format('YYYY-MM-DD') === day)
          if (!rows.length) return null
          if (byQty) {
            let t = 0
            let g = 0
            rows.forEach(a => {
              t += Number(a.Qty || 0)
              g += Number(a.QualifiedQty || 0)
            })
            return t > 0 ? parseFloat(((g / t) * 100).toFixed(2)) : null
          }
          const pass = rows.filter(a => Number(a.InspResult) === 1).length
          return parseFloat(((pass / rows.length) * 100).toFixed(2))
        })
      })
    },
    setTrendChart(chartKey, dataX, dataY) {
      if (!this.charts[chartKey]) {
        return
      }
      const gap = this.buildTrendGapSeries(dataY)
      const opt = this.charts[chartKey].getOption() || {}
      const base = (opt.series && opt.series[0]) || {}
      const lineColor = (base.lineStyle && base.lineStyle.color) || (base.itemStyle && base.itemStyle
        .color) || '#888'
      const textColor = this.$store.state.getTextColor
      const solidSeries = {
        name: base.name || '趋势',
        type: 'line',
        smooth: false,
        connectNulls: false,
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
        areaStyle: base.areaStyle,
        label: {
          show: true,
          position: 'top',
          color: textColor,
          fontSize: 12,
          formatter: function (params) {
            if (params.value == null || params.value <= 0) {
              return ''
            }
            return parseFloat(Number(params.value).toFixed(2)) + '%'
          }
        },
        data: gap.solid
      }
      const dashedSeries = (gap.dashedSegments || []).map(data => ({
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
      this.charts[chartKey].setOption({
        animation: false,
        xAxis: {
          data: dataX
        },
        series: [solidSeries].concat(dashedSeries)
      }, {
        replaceMerge: ['series']
      })
    },
    buildTrendGapSeries(arrY) {
      const list = arrY || []
      const solid = list.map(v => (v > 0 ? v : null))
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
    getTrend30() {
      const areaIds = Array.isArray(this.AreaId) ? this.AreaId : (this.AreaId ? [this.AreaId] : [])
      if (!areaIds.length) {
        return
      }
      if (!this._pollPeriod || !this._pollPeriod.begin()) {
        return
      }
      const map = this.kpiCodeMap || {}
      const done = (ok) => this._pollPeriod.finish(ok, () => this.getTrend30())
      this.ensureServerToday().then(() => {
        const end = this.todayStr
        const start = this.$moment(end).add(-6, 'days').format('YYYY-MM-DD')
        const dataX = this.$getDaysBetween(start, end).map(d => this.$moment(d).format('MM/DD'))
        // 前三块：达成率(Cube) + 首件/巡检(质检分页)；第四块：冲压注塑=稼动率(Cube)，其余=FQC(质检)
        const fourth = this.isStampOrInjectBoard
          ? this.loadTrendByCode(map.Oee, areaIds, start, end, true)
          : this.loadInspTrendByType(1300, areaIds, start, end, true)
        return Promise.all([
          this.loadTrendByCode(map.ProdAchvRate, areaIds, start, end, true),
          this.loadInspTrendByType(1000, areaIds, start, end, false),
          this.loadInspTrendByType(1100, areaIds, start, end, false),
          fourth
        ]).then(([achv, fapr, patrol, fourthY]) => {
          this.setTrendChart('achv', dataX, achv)
          this.setTrendChart('fapr', dataX, fapr)
          this.setTrendChart('patrol', dataX, patrol)
          this.setTrendChart(this.isStampOrInjectBoard ? 'oee' : 'fqc', dataX, fourthY)
        })
      }).then(() => {
        done(true)
      }).catch(() => {
        done(false)
      })
    },
    //近7日-曲线图（旧逻辑保留，当前未调用）
    getAreaPeriodKpi() {
      let doc = this
      let end = this.todayStr
      let start = this.$moment(end).add(-6, "days").format("YYYY-MM-DD")
      return new Promise(resolve => {
        this.$http.post("/api/PerfAnalysis/GetAreaPeriodKpi?beginDateTime=" + start + "&endDateTime=" +
          end, JSON.stringify(this.AreaId)).then(res => {
            uni.hideLoading({})
            if (timerPeriod) {
              clearTimeout(timerPeriod)
            }
            timerPeriod = setTimeout(() => {
              this.getAreaPeriodKpi()
            }, this.$store.state.PeriodTime)
            if (this.$isApiSuccess(res)) {
              let result = this.$getApiData(res) || []
              result.forEach(item => {
                item.AvailabilityRate = item.AvailabilityRate ? item
                  .AvailabilityRate * 100 : 0
                item.PerformanceRate = item.PerformanceRate ? item
                  .PerformanceRate * 100 : 0
                item.QualityRate = item.QualityRate ? item.QualityRate * 100 : 0
                item.Oee = item.Oee ? item.Oee * 100 : 0
                item.AttainmentRate = item.AttainmentRate ? item.AttainmentRate *
                  100 : 0
                item.Ope = item.Ope ? item.Ope * 100 : 0
              })
              let dataX = this.$getDaysBetween(start, end)
              let dataX1 = []
              let dataY_Ope_radar = [] //综合效率
              let dataY_AttainmentRate_radar = [] //计划达成率
              let dataY_Oee_radar = []
              let dataY_good_radar = []
              let dataY_Oee = []
              let dataY_good = []
              let dataY_RealQty = []
              let dataY_PlanQty = []
              let dataY_Availability = []
              let dataY_Performance = []
              dataX.forEach(item0 => {
                dataX1.push(this.$moment(item0).format("MM/DD"))
                let obj = result.find(a => {
                  return this.$moment(a.StatsDate).format(
                    "YYYY-MM-DD") ==
                    item0
                })
                if (obj) {
                  obj.Ope = obj.Ope ? obj.Ope : 0
                  dataY_Ope_radar.push(parseFloat((obj.Ope).toFixed(2)))
                  dataY_AttainmentRate_radar.push(parseFloat((obj.AttainmentRate)
                    .toFixed(2)))
                  dataY_Oee_radar.push(parseFloat((obj.Oee).toFixed(2)))
                  dataY_Oee.push(parseFloat((obj.Oee).toFixed(2)))
                  dataY_good_radar.push(parseFloat((obj.QualityRate)
                    .toFixed(2)))
                  dataY_good.push(parseFloat((obj.QualityRate)
                    .toFixed(2)))
                  dataY_RealQty.push(parseFloat((obj.RealQty)))
                  dataY_PlanQty.push(parseFloat((obj.PlanQty)))
                  dataY_Availability.push(parseFloat((obj
                    .AvailabilityRate)))
                  dataY_Performance.push(parseFloat((obj
                    .PerformanceRate)))
                } else {
                  dataY_Oee.push(0)
                  dataY_good.push(0)
                  dataY_RealQty.push(0)
                  dataY_PlanQty.push(0)
                  dataY_Availability.push(0)
                  dataY_Performance.push(0)
                }
              })
              // 良品率趋势暂用假数据（95~99）
              dataY_good = [96.2, 97.5, 95.8, 98.1, 97.0, 98.6, 96.9]
              if (this.charts.goodRate) {
                this.charts.goodRate.setOption({
                  xAxis: {
                    data: dataX1,
                  },
                  series: [{
                    data: dataY_good
                  }]
                });
              }
              // 产量趋势暂用假数据（6000~9000）
              dataY_RealQty = [7200, 8500, 6800, 8900, 7600, 8300, 7950]
              dataY_PlanQty = [7500, 8200, 7500, 8500, 8000, 8000, 7800]
              this.getOutputData(dataX1, dataY_RealQty, dataY_PlanQty)

            }
          }).catch(e => {
            uni.hideLoading()
          })
      })

    },
    //设备运行概览（与 deviceBoard3 同源：GetAreaWorkCenterOverview + EqStatus 六态）
    getDevices() {
      if (!this.AreaId || (Array.isArray(this.AreaId) && this.AreaId.length == 0)) {
        return
      }
      if (!this._pollDevice || !this._pollDevice.begin()) {
        return
      }
      const areaIds = Array.isArray(this.AreaId) ? this.AreaId : [this.AreaId]
      const done = (ok) => this._pollDevice.finish(ok, () => this.getDevices())
      const areaIdsParam = areaIds.join(',')
      this.$http.post('/api/DataViz/GetAreaWorkCenterOverview?areaIds=' + areaIdsParam, '{}')
        .then(res => {
          done(true)
          if (!this.$isApiSuccess(res)) {
            return
          }
          const result = this.$getApiData(res) || []
          // 3010 待机;3020 生产;3030 故障;3040 未开机;3050 调试;3060 计划内
          this.state_3010_len = result.filter(a => a.EqStatus == 3010).length
          this.state_3020_len = result.filter(a => a.EqStatus == 3020).length
          this.state_3030_len = result.filter(a => a.EqStatus == 3030).length
          this.state_3040_len = result.filter(a => a.EqStatus == 3040).length
          this.state_3050_len = result.filter(a => a.EqStatus == 3050).length
          this.state_3060_len = result.filter(a => a.EqStatus == 3060).length
        }).catch(() => {
          done(false)
        })
    },
    fmtShort(dt) {
      if (!dt) {
        return '-'
      }
      return this.$moment(dt).format('MM-DD HH:mm')
    },
    getWorkOrderStatusMeta(status) {
      const dark = this.currentSkin == 1
      const map = {
        100: {
          name: '等待中',
          color: dark ? '#ff9a3c' : '#d97706'
        },
        200: {
          name: '待生产',
          color: dark ? '#c4a0ff' : '#7c3aed'
        },
        210: {
          name: '进行中',
          color: dark ? '#4ade80' : '#059669'
        },
        220: {
          name: '已挂起',
          color: dark ? '#facc15' : '#ca8a04'
        },
        300: {
          name: '已关闭',
          color: dark ? '#a3a3a3' : '#6b7280'
        }
      }
      return map[status] || {
        name: '-',
        color: dark ? '#a3a3a3' : '#6b7280'
      }
    },
    getRatioLevel(actual, base) {
      if (!base && base !== 0) {
        return 'cell-tag-gray'
      }
      if (!base) {
        return 'cell-tag-gray'
      }
      const r = actual / base
      if (r >= 0.95) {
        return 'cell-tag-green'
      }
      if (r >= 0.85) {
        return 'cell-tag-yellow'
      }
      return 'cell-tag-red'
    },
    enrichWorkOrder(item) {
      const statusMeta = this.getWorkOrderStatusMeta(item.WorkOrderStatus)
      this.$set(item, 'statusName', statusMeta.name)
      this.$set(item, 'statusColor', statusMeta.color)

      // 预计完成 EstCompleteAt；当前时间已超过预计完成则标红
      const estEnd = item.EstCompleteAt
      const isEstOverdue = !!(estEnd && this.serverNow && this.$moment(this.serverNow).isAfter(this.$moment(estEnd)))
      this.$set(item, 'isEstOverdue', isEstOverdue)

      // 性能：实际 Uph / 理论 StdUph
      const actualUph = item.Uph != null && item.Uph !== '' ? item.Uph : item.ActualUph
      const theoryUph = item.StdUph != null && item.StdUph !== '' ? item.StdUph : item.TheoryUph
      const hasPerf = actualUph !== undefined && actualUph !== null && actualUph !== '' &&
        theoryUph !== undefined && theoryUph !== null && theoryUph !== ''
      this.$set(item, 'perfText', hasPerf ? (this.$safeFormatNumber(actualUph, 0) + ' / ' + this
        .$safeFormatNumber(theoryUph, 0)) : '- / -')
      this.$set(item, 'perfLevel', hasPerf ? this.getRatioLevel(Number(actualUph), Number(theoryUph)) :
        'cell-tag-gray')

      // 质量：GoodQty / OutputQty（兼容旧字段）
      const goodQty = Number(item.GoodQty != null ? item.GoodQty : (item.CpltQty || 0))
      const reportQty = Number(item.OutputQty != null ? item.OutputQty : (goodQty + Number(item
        .CpltBadQty || 0)))
      const planQty = Number(item.Qty || 0)
      this.$set(item, 'ReportQty', reportQty)
      // 进度条文案：良品 / 报工 / 目标量；颜色：良品/报工；宽度：报工/目标量
      this.$set(item, 'yieldText', this.$safeFormatNumber(goodQty, 0) + ' / ' + this.$safeFormatNumber(
        reportQty, 0) + ' / ' + this.$safeFormatNumber(planQty, 0))
      this.$set(item, 'qualityLevel', this.getRatioLevel(goodQty, reportQty))

      const percent = planQty == 0 ? 0 : Math.min(100, parseFloat(((reportQty / planQty) * 100).toFixed(0)))
      this.$set(item, 'Percent', percent)
    },
    getWorkOrders(n) {
      if (!this.AreaId || (Array.isArray(this.AreaId) && this.AreaId.length == 0)) {
        return
      }
      if (!this._pollWorkOrder || !this._pollWorkOrder.begin()) {
        return
      }
      const areaIds = Array.isArray(this.AreaId) ? this.AreaId : [this.AreaId]
      const sortFilter = {
        FilterConditions: [{
          FieldName: 'WorkOrderStatus',
          FieldValues: [200, 210, 220],
          Operator: 'Or'
        }]
      }
      const done = (ok) => this._pollWorkOrder.finish(ok, () => this.getWorkOrders())
      const areaIdsParam = areaIds.join(',')
      this.ensureServerToday().then(() => {
        return this.$http
          .post('/api/DataViz/GetAreaWorkOrderOverview?areaIds=' + areaIdsParam, JSON.stringify(
            sortFilter))
      }).then(res => {
        uni.hideLoading()
        done(true)
        if (!this.$isApiSuccess(res)) {
          return
        }
        let result = this.$getApiData(res).Collection || []
        result.forEach(item => {
          this.enrichWorkOrder(item)
        })
        // 统计仍按全量；列表只展示进行中(210)
        this.WaitingNum = result.filter(a => a.WorkOrderStatus == 200).length
        this.RunningNum = result.filter(a => a.WorkOrderStatus == 210).length
        this.SuspendNum = result.filter(a => a.WorkOrderStatus == 220).length
        this.FinishNum = 0
        this.WorkOrderList = result.filter(a => a.WorkOrderStatus == 210)
        this.startIndex = 0
        if (n == 1) {
          this.startRolling();
        }
      }).catch(() => {
        uni.hideLoading()
        done(false)
      })
    },
    setVisibleSubtitle(val) {
      this.showSubtitle = val
    },
    touchDataUpdatedAt() {
      // 仅作刷新信号；展示时刻由 headerBoard 按服务器时间快照
      this.dataUpdatedAt = Date.now()
    },
    updateSkin() {
      ;['achv', 'fapr', 'patrol', 'oee', 'fqc'].forEach(key => {
        if (!this.charts[key]) {
          return
        }
        this.charts[key].setOption({
          yAxis: {
            splitLine: this.getSplitLine(),
            axisLabel: {
              color: this.$store.state.getTextColor,
            }
          },
          xAxis: {
            axisLabel: {
              color: this.$store.state.getTextColor
            }
          }
        })
      })
      // 切换皮肤后刷新状态色（内联 style 需重新赋值）
      if (this.WorkOrderList && this.WorkOrderList.length) {
        this.WorkOrderList.forEach(item => this.enrichWorkOrder(item))
      }
      this.$forceUpdate()
    },
    // 【核心解决：大屏图表变小/错位问题】
    reRenderScaleAndCharts() {
      // 1. 瞬间将画布比例恢复到原始 1920*1080
      this.scaleStyle = `transform: translate(-50%, -50%) scale(1, 1);`;

      setTimeout(() => {
        // 2. 此时让图表初始化或重绘，它们会获取到完美的真实分辨率
        if (Object.keys(this.charts).length === 0) {
          this.initAllCharts();
        } else {
          Object.values(this.charts).forEach(chart => chart && chart.resize());
        }

        // 3. 绘制完毕后，立刻根据实际屏幕宽高拉伸铺满
        setTimeout(() => {
          this.handleScale();
          this.showPage = true
        }, 100);
      }, 100);
    },
    handleScale() {
      try {
        const info = uni.getSystemInfoSync();
        const ww = info.windowWidth;
        const wh = info.windowHeight;
        // 分别计算 X 和 Y 轴的缩放比例（独立拉伸铺满）
        const scaleX = ww / 1920;
        const scaleY = wh / 1080;
        this.scaleStyle = `transform: translate(-50%, -50%) scale(${scaleX}, ${scaleY});`;
      } catch (e) {
        console.error('获取系统尺寸失败', e);
      }
    },

    initAllCharts() {
      this.ensureServerToday().then(() => {
        let end = this.todayStr
        let start = this.$moment(end).add(-6, 'days').format("YYYY-MM-DD")
        let dateArr = this.$getDaysBetween(start, end)
        let arrX = []
        dateArr.forEach(item => {
          arrX.push(moment(item).format("MM/DD"))
        })
        this.initPercentLineChart('achvChart', 'achv', arrX, 'rgba(185, 139, 255, 1)')
        this.initPercentLineChart('faprChart', 'fapr', arrX, 'rgba(254, 105, 184, 1)')
        this.initPercentLineChart('patrolChart', 'patrol', arrX, 'rgba(56, 182, 238, 1)')
        if (this.isStampOrInjectBoard) {
          this.initPercentLineChart('oeeChart', 'oee', arrX, 'rgba(16, 185, 129, 1)')
        } else {
          this.initPercentLineChart('fqcChart', 'fqc', arrX, 'rgba(16, 185, 129, 1)')
        }
        this.getArea()
      })
    },
    initPercentLineChart(refName, chartKey, arrX, lineColor) {
      const chartNode = this.getChartRef(refName)
      if (!chartNode || !chartNode.init) {
        return
      }
      const emptyY = (arrX || []).map(() => null)
      const topColor = lineColor.replace(', 1)', ', 0.28)')
      const bottomColor = lineColor.replace(', 1)', ', 0)')
      const textColor = this.$store.state.getTextColor
      const option = {
        grid: {
          top: '10%',
          left: '1%',
          right: '2%',
          bottom: '8%',
          containLabel: true
        },
        animation: false,
        xAxis: {
          type: 'category',
          data: arrX,
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.xAxisLabelSize,
          }
        },
        yAxis: {
          type: 'value',
          splitLine: this.getSplitLine(),
          name: '',
          axisLabel: {
            color: textColor,
            fontSize: this.$store.state.xAxisLabelSize,
            formatter: '{value}%'
          },
        },
        series: [{
          name: '趋势',
          data: emptyY,
          type: 'line',
          smooth: false,
          connectNulls: false,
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
              color: topColor
            },
            {
              offset: 1,
              color: bottomColor
            }
            ])
          },
          label: {
            show: true,
            position: 'top',
            color: textColor,
            fontSize: 12,
            formatter: function (params) {
              if (params.value == null || params.value <= 0) {
                return ''
              }
              return parseFloat(Number(params.value).toFixed(2)) + '%'
            }
          }
        },
        {
          name: '断点连接',
          data: emptyY,
          type: 'line',
          smooth: false,
          connectNulls: true,
          symbol: 'none',
          itemStyle: {
            color: lineColor
          },
          lineStyle: {
            color: lineColor,
            width: 2,
            type: 'dashed'
          },
          silent: true,
          z: 1
        }
        ]
      }
      if (this.charts[chartKey] && this.charts[chartKey].setOption) {
        this.charts[chartKey].setOption(option, {
          lazyUpdate: true
        })
        return
      }
      chartNode.init(echarts, chart => {
        chart.setOption(option)
        this.charts[chartKey] = chart
      })
    },
    getImg(item) {
      let EqImage = this.$getPathByServerPath(item)
      return EqImage
    },
    // getWorkerOrder() {
    // 	var doc = this;
    // 	var sortFilter = {};
    // 	var filters = [];

    // 	filters.push({
    // 		FieldName: 'WorkOrderStatus',
    // 		FieldValues: [200, 210, 220],
    // 		Operator: 'Or'
    // 	});
    // 	sortFilter.FilterConditions = filters;
    // 	this.$http
    // 		.post('/api/OrderMgmt/GetWorkOrderList', JSON.stringify(sortFilter))
    // 		.then(res => {
    // 			if (this.$isApiSuccess(res)) {
    // 				let result = this.$getApiData(res).Collection
    // 				this.WorkOrderList = result
    // 			}
    // 		})

    // },
    startRolling() {
      const pageSize = 9;
      this.stopRollProgress();
      if (this.WorkOrderList.length <= pageSize) {
        this.showRollProgress = false;
        this.rollProgress = 0;
        return;
      }
      this.showRollProgress = true;
      this.resetRollProgress();
      if (this.timer) {
        clearInterval(this.timer)
        this.timer = null
      }
      this.timer = setInterval(() => {
        if (this.startIndex + pageSize >= this.WorkOrderList.length) {
          this.startIndex = 0;
        } else {
          this.startIndex += 1;
        }
        this.resetRollProgress();
      }, this.intervalDevice);
    },
    resetRollProgress() {
      this.stopRollProgress();
      this.rollStartAt = Date.now();
      this.rollProgress = 0;
      this.progressTimer = setInterval(() => {
        const elapsed = Date.now() - this.rollStartAt;
        const percent = (elapsed / this.intervalDevice) * 100;
        this.rollProgress = percent >= 100 ? 100 : percent;
      }, 50);
    },
    stopRollProgress() {
      if (this.progressTimer) {
        clearInterval(this.progressTimer);
        this.progressTimer = null;
      }
    },
    stopRolling() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
      this.stopRollProgress();
      this.rollProgress = 0;
      this.showRollProgress = false;
      if (timer0) {
        clearInterval(timer0)
      }
      if (timerDevice) {
        clearTimeout(timerDevice)
      }
      if (timerOee) {
        clearTimeout(timerOee)
      }
      if (timerOutPut) {
        clearTimeout(timerOutPut)
      }
      if (timerAlarm) {
        clearTimeout(timerAlarm)
      }
      if (timerDefectType) {
        clearTimeout(timerDefectType)
      }
      if (timerPeriod) {
        clearTimeout(timerPeriod)
      }
      if (timerDaily) {
        clearTimeout(timerDaily)
      }
      if (timerWorkOrder) {
        clearTimeout(timerWorkOrder)
      }
      if (this._pollDaily) this._pollDaily.stop()
      if (this._pollPeriod) this._pollPeriod.stop()
      if (this._pollDevice) this._pollDevice.stop()
      if (this._pollWorkOrder) this._pollWorkOrder.stop()
    },
    // getCurrentOrder(device) {
    // 	let RunningWorOrder;
    // 	let result210 = this.WorkOrderList.filter(a => {
    // 		return a.WorkOrderStatus == 210 && a.WorkCenterId == device.WorkCenterId
    // 	})
    // 	if (result210.length > 0) {
    // 		RunningWorOrder = result210[0]
    // 	} else {
    // 		let resultOther = this.WorkOrderList.filter(a => {
    // 			return (a.WorkOrderStatus == 200 && a.WorkCenterId == device.WorkCenterId) || (a
    // 				.WorkOrderStatus == 220 && a.WorkCenterId == device.WorkCenterId)
    // 		})
    // 		if (resultOther.length > 0) {
    // 			RunningWorOrder = resultOther[0]
    // 		}
    // 	}
    // 	if (RunningWorOrder) {
    // 		return RunningWorOrder.WorkOrderNo
    // 	} else {
    // 		return "-"
    // 	}
    // },
    getStatusName(state) {
      if (state == 3010) {
        return "待机"
      } else if (state == 3020) {
        return "生产"
      } else if (state == 3030) {
        return "故障"
      } else if (state == 3040) {
        return "未开机"
      } else {
        return state
      }
    },
    getChartRef(refName) {
      const ref = this.$refs[refName];
      return Array.isArray(ref) ? ref[0] : ref;
    },
    // 【调整】压缩图表留白，把 bottom 和 left 压紧
    getCommonGrid() {
      return {
        top: '5%',
        left: '1%',
        right: '2%',
        bottom: '8%',
        containLabel: true
      };
    },
    getSplitLine() {
      return {
        show: true,
        lineStyle: {
          color: this.getLineColor(),
          type: 'solid'
        }
      };

    },
    getLineColor() {
      if (this.currentSkin == 1) {
        return '#26354c'
      } else {
        return '#e8e9eb'
      }
    },
    getTextColor() {
      if (this.currentSkin == 1) {
        return '#8fa0b5'
      } else {
        return '#42567e'
      }
    },
    //综合指标
    initTotalChart(num1, num2, num3, num4) {
      num1 = num1 < 100 ? num1 : 100
      num2 = num2 < 100 ? num2 : 100
      num3 = num3 < 100 ? num3 : 100
      num4 = num4 < 100 ? num4 : 100
      const chartNode = this.getChartRef('totalChart');
      if (!chartNode || !chartNode.init) return;
      let color1 = this.$store.state.currentSkin == 1 ? "#3b77b3" : "#55aaff"
      let color2 = this.$store.state.currentSkin == 1 ? "#b65535" : "#ff784b"
      let options = {

        grid: this.getCommonGrid(),
        animation: false,
        color: [color1, color2],
        radar: [{
          indicator: [{
            text: "生产综合效率",
            max: 100,
            actualValue: num1
          },
          {
            text: "计划达成率",
            max: 100,
            actualValue: num2
          },
          {
            text: "工单完工入库率",
            max: 100,
            actualValue: num3
          },
          {
            text: "设备综合效率",
            max: 100,
            actualValue: num4
          },
          ],
          center: ["50%", "50%"],
          radius: 100,
          splitNumber: 4,
          splitArea: {
            // 坐标轴在 grid 区域中的分隔区域，默认不显示。
            show: true,
            areaStyle: {
              // 分隔区域的样式设置。
              color: ["rgba(0,0,0,0)",
                "rgba(100,100,100,0.1)"
              ], // 分隔区域颜色。分隔区域会按数组中颜色的顺序依次循环设置颜色。默认是一个深浅的间隔色。
            },
          },
          name: {
            backgroundColor: 'transparent',
            formatter: function (value, indicatorOpt) {
              // value 对应 indicator 中的 name
              // indicatorOpt 对应当前的 indicator 对象，可以拿到 actualValue
              let dataStyleName = "dataRed"

              return '{title|' + value + '}\n{' + dataStyleName + '|' + indicatorOpt
                .actualValue + '%' + '}';
            },
            rich: {
              title: {
                backgroundColor: 'transparent', // 背景色
                color: this.$store.state
                  .getTextColor, // 文字颜色
                fontSize: 16, // 字号
                align: 'center', // 居中对齐
                lineHeight: 25 // 行高，可用于控制两行文字的间距
              },
              data: {
                color: this.$store.state.currentSkin == 1 ? "#BED3FF" :
                  "#42567e", // 数值颜色（例如蓝色）
                fontSize: 18, // 数值字号稍大
                fontWeight: 'bold', // 加粗
                align: 'center', // 居中对齐
                // backgroundColor: '#eff6ff', // 背景色
                padding: [4, 8], // 内边距 [上/下, 左/右]
                borderRadius: 4 // 圆角
              },
              dataRed: {
                color: '#ff4b54',
                fontSize: 16,
                align: 'center'
              },
              dataYellow: {
                color: '#e6be38',
                fontSize: 16,
                align: 'center'
              },
              dataGreen: {
                color: '#07a16e',
                fontSize: 16,
                align: 'center'
              }
            }
            // textStyle: {
            // 	color: "#ffffff",
            // 	backgroundColor: this.$store.state.currentSkin == 1 ? this.$store
            // 		.state
            // 		.barBackDark : "#666",
            // 	borderRadius: 2,
            // 	padding: [4, 4],
            // 	fontSize: 14,
            // },
          },

        },],

        series: [

          {
            name: "雷达图",
            type: "radar",
            data: [{
              value: [90, 90, 90, 90],
              name: "a",
              lineStyle: {
                normal: {
                  type: "dashed",
                },
              },
            },
            {
              value: [num1, num2, num3, num4],
              name: "b",
              areaStyle: {
                normal: {
                  opacity: 0.9,
                  color: new echarts.graphic.RadialGradient(0.5, 0.5,
                    1, [{
                      color: "rgba(255,115,80,0.1)",
                      offset: 0,
                    },
                    {
                      color: "rgba(255,115,80,0.8)",
                      offset: 1,
                    },
                  ]),
                },
              },
              label: {
                normal: {
                  show: true,
                  formatter: function (params) {
                    return params.value;
                  },
                },
              },
            },
            ],
          },
        ],
      }
      if (this.charts.totalRate) {
        this.charts.totalRate.setOption(options)
        return
      }
      chartNode.init(echarts, chart => {
        chart.setOption(options)
        this.charts.totalRate = chart;
      })
    },
    initOEEChart(dataX, dataY) {
      const chartNode = this.getChartRef('oeeChart');
      if (!chartNode || !chartNode.init) return;
      chartNode.init(echarts, chart => {
        chart.setOption({
          grid: this.getCommonGrid(),
          animation: false,
          xAxis: {
            type: 'category',
            data: dataX,
            axisLabel: {
              color: this.$store.state.getTextColor,
              fontSize: this.$store.state.xAxisLabelSize,
            }
          },

          yAxis: {
            type: 'value',
            axisLabel: {
              color: this.$store.state.getTextColor,
              fontSize: this.$store.state.yAxisLabelSize,
              formatter: '{value}%'
            },
            splitLine: this.getSplitLine(),
            max: 100
          },
          series: [{
            data: dataY,
            type: 'line',
            smooth: true,
            symbol: 'none',
            itemStyle: {
              color: 'rgba(255, 102, 186, 1)'
            },
            areaStyle: {
              // 【核心修改】使用 LinearGradient 实现从上(y=0)到下(y=1)的渐变
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1,
                [{
                  offset: 0,
                  color: 'rgba(255, 102, 186, 0.2)'
                }, // 顶部颜色（深红）
                {
                  offset: 1,
                  color: 'rgba(255, 102, 186, 0)'
                } // 底部颜色（透明）
                ])
            }
          }]
        });
        this.charts.oee = chart;
        // this.getOeeData()
      });
    },
    //产量趋势
    getOutputData(arrX, arrY, planY) {
      let colors = {}
      let maxY = Math.max(...arrY) * 1
      let maxArr = []
      arrY.forEach((item, index) => {
        maxArr.push(maxY)
        let percent = planY[index] == 0 && arrY[index] > 0 ? 1 : planY[index] == 0 ? 0 : arrY[index] /
          planY[index] //与日计划比较
        if (percent >= 1) {
          this.$set(colors, arrX[index], 'green')
        } else if (percent < 1 && percent >= 0.8) {
          this.$set(colors, arrX[index], 'yellow')
        } else {
          this.$set(colors, arrX[index], 'red')
        }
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
      if (!this.charts.output) {
        return
      }
      this.charts.output.setOption({
        xAxis: {
          data: arrX,
        },
        series: [{
          data: maxArr
        },
        {
          data: arrY,
          itemStyle: {
            color: function (params) {
              let color;
              if (colors[params.name] == 'green') {
                return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: '#00d400'
                },
                {
                  offset: 1,
                  color: '#00ad00'
                } // 底部颜色（
                ])
              } else if (colors[params.name] == 'yellow') {
                return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: '#f9ea11'
                },
                {
                  offset: 1,
                  color: '#ddd60e'
                } // 底部颜色（
                ])
              } else {
                return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: '#ff4c05'
                },
                {
                  offset: 1,
                  color: '#da3a0a'
                } // 底部颜色（
                ])
              }
            },
            borderRadius: 0
          },
        },
        { //顶部的白色横杠
          data: symbolY,
          itemStyle: {
            color: function (params) {
              // 根据数值大小返回不同颜色
              if (colors[params.name] == 'green') {
                return "#00d400"
              } else if (colors[params.name] == 'yellow') {
                return '#f9ea11'
              } else {
                return '#ff4c05'
              }
            }
          },
        },
        ]
      });
    },
    //稼动率趋势
    getTimeOeeData(arrX, arrY) {
      let maxArr = []
      arrY.forEach(a => {
        maxArr.push(100)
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
    // 性能效率趋势 
    getPerformanceOeeData(arrX, arrY) {
      let maxArr = []
      arrY.forEach(a => {
        maxArr.push(100)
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
    initOutputChart(dataX, dataY) {
      let doc = this
      // 产量趋势暂用假数据（6000~9000）
      let dataY1 = [7200, 8500, 6800, 8900, 7600, 8300, 7950]
      // let start = moment().add(-6, 'days').format("YYYY-MM-DD")
      // let end = moment().format("YYYY-MM-DD")
      // let dateArr = this.$getDaysBetween(start, end)
      // let arrX = []
      // dateArr.forEach(item => {
      // 	arrX.push(moment(item).format("MM/DD"))
      // })
      // dataX = arrX
      let option = {
        grid: this.getCommonGrid(),
        animation: false,
        xAxis: {
          type: 'category',
          data: dataX,
          axisLabel: {
            color: this.$store.state.getTextColor,
            fontSize: this.$store.state.xAxisLabelSize,
          }
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: this.$store.state.getTextColor,
            fontSize: this.$store.state.yAxisLabelSize,
          },
          splitLine: false
        },
        series: [{
          // 产量趋势背景柱（假数据最大值）
          data: [8900, 8900, 8900, 8900, 8900, 8900, 8900],
          type: 'bar',
          barWidth: '25%',
          barGap: '-100%', // 调整柱形间的距离
          itemStyle: {
            color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
              .$store.state
              .barBackLight,
            borderRadius: 0
          },
          z: 1
        },
        {
          data: dataY1,
          type: 'bar',
          barWidth: '25%',

          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: '#B98BFF'
            },
            {
              offset: 1,
              color: '#9798FF'
            } // 底部颜色（
            ]),
            borderRadius: 0
          },
          label: {
            color: this.$store.state.getTextColor,
            show: true, // 开启数值显示
            position: 'top',
            distance: 8,
            // formatter: function(params) {
            // 	// params.value 是当前柱子的原始数值
            // 	// Number() 确保它是数字类型，toFixed(2) 强制保留两位小数
            // 	if (params.value > 0) {
            // 		return parseFloat(Number(params.value).toFixed(2)) + '%'
            // 		// return doc.$safeFormatNumber(params.value,0)
            // 	} else {
            // 		return ''
            // 	}
            // }

          },
          z: 2
        },
        { //顶部的白色横杠
          type: 'pictorialBar',
          symbol: 'rect',
          symbolSize: [15, 0],
          symbolOffset: [0, -6],
          symbolPosition: 'end',
          data: dataY1,
          itemStyle: {
            color: '#7318FF',
          },
        },
        ]
      }
      //产量趋势
      const chartNodeOutput = this.getChartRef('outputChart');
      if (!chartNodeOutput || !chartNodeOutput.init) return;
      let option0 = JSON.parse(JSON.stringify(option))
      option0.series[1].label.formatter = (params => {
        if (params.value > 0) {
          // return parseFloat(Number(params.value).toFixed(2))+'%'
          return doc.$safeFormatNumber(params.value, 0)
        } else {
          return ''
        }
      })
      chartNodeOutput.init(echarts, chart => {
        chart.setOption(option0);
        this.charts.output = chart;
        // this.getOutputData()
      });
      //稼动率趋势
      const chartNodeTimeOee = this.getChartRef('timeOeeChart');
      if (!chartNodeTimeOee || !chartNodeTimeOee.init) return;
      let option1 = JSON.parse(JSON.stringify(option))
      option1.yAxis.max = 100
      option1.yAxis.axisLabel.formatter = '{value}%'

      option1.series[1].label.formatter = (params => {
        if (params.value > 0) {
          return parseFloat(Number(params.value).toFixed(2)) + '%'
          // return doc.$safeFormatNumber(params.value, 0)
        } else {
          return ''
        }
      })
      option1.series[1].itemStyle.color = (params => {
        let val = params.value;
        // 根据数值大小返回不同颜色
        if (val >= 93) {
          return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: '#00d400'
          },
          {
            offset: 1,
            color: '#00ad00'
          } // 底部颜色（
          ])
        } else if (val >= 85) {
          return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: '#f9ea11'
          },
          {
            offset: 1,
            color: '#ddd60e'
          } // 底部颜色（
          ])
        } else {
          return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: '#ff4c05'
          },
          {
            offset: 1,
            color: '#da3a0a'
          } // 底部颜色（
          ])
        }
      })

      option1.series[2].itemStyle.color = (params => {
        let val = params.value;
        // 根据数值大小返回不同颜色
        if (val >= 93) {
          return "#00d400"
        } else if (val >= 85) {
          return '#f9ea11'
        } else {
          return '#ff4c05'
        }
      })
      chartNodeTimeOee.init(echarts, chart => {
        chart.setOption(option1);
        this.charts.timeOee = chart;
        // this.getTimeOeeData()
      });
      //性能效率趋势

      const chartNodePerformance = this.getChartRef('performanceChart');
      if (!chartNodePerformance || !chartNodePerformance.init) return;
      let option2 = JSON.parse(JSON.stringify(option))
      option2.yAxis.max = 100
      option2.yAxis.axisLabel.formatter = '{value}%'
      option2.series[1].label.formatter = (params => {
        if (params.value > 0) {
          return parseFloat(Number(params.value).toFixed(2)) + '%'
          // return doc.$safeFormatNumber(params.value, 0)
        } else {
          return ''
        }
      })
      // option2.series[1].label = {
      // 	formatter: function(params) {
      // 		// params.value 是当前柱子的原始数值
      // 		// Number() 确保它是数字类型，toFixed(2) 强制保留两位小数
      // 		if (params.value > 0) {
      // 			return parseFloat(Number(params.value).toFixed(2))+'%'
      // 			// return doc.$safeFormatNumber(params.value, 0)
      // 		} else {
      // 			return ''
      // 		}
      // 	}
      // }
      option2.series[1].itemStyle.color = (params => {
        let val = params.value;
        // 根据数值大小返回不同颜色
        if (val >= 95) {
          return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: '#00d400'
          },
          {
            offset: 1,
            color: '#00ad00'
          } // 底部颜色（
          ])
        } else if (val >= 85) {
          return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: '#f9ea11'
          },
          {
            offset: 1,
            color: '#ddd60e'
          } // 底部颜色（
          ])
        } else {
          return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
            offset: 0,
            color: '#ff4c05'
          },
          {
            offset: 1,
            color: '#da3a0a'
          } // 底部颜色（
          ])
        }
      })

      option2.series[2].itemStyle.color = (params => {
        let val = params.value;
        // 根据数值大小返回不同颜色
        if (val >= 95) {
          return "#00d400"
        } else if (val >= 85) {
          return '#f9ea11'
        } else {
          return '#ff4c05'
        }
      })
      chartNodePerformance.init(echarts, chart => {
        chart.setOption(option2);
        this.charts.performanceOee = chart;
        // this.getPerformanceOeeData()
      });
    },
    initgoodRateChart() {
      let end = this.todayStr
      let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
      let dateArr = this.$getDaysBetween(start, end)
      let arrX = []
      dateArr.forEach(item => {
        arrX.push(moment(item).format("MM/DD"))

      })
      const chartNodeGoodRate = this.getChartRef('goodRateChart');
      if (!chartNodeGoodRate || !chartNodeGoodRate.init) return;
      chartNodeGoodRate.init(echarts, chart => {
        chart.setOption({
          grid: this.getCommonGrid(),
          animation: false,
          xAxis: {
            type: 'category',
            data: arrX,
            axisLabel: {
              color: this.$store.state.getTextColor,
              fontSize: this.$store.state.xAxisLabelSize,
            }
          },
          yAxis: {
            type: 'value',
            splitLine: this.getSplitLine(),
            name: "",
            nameGap: 20,
            nameTextStyle: {
              color: this.$store.state.getTextColor // 设置Y轴名称的颜色为红色
            },
            axisLabel: {
              color: this.$store.state.getTextColor,
              fontSize: this.$store.state.xAxisLabelSize,
              formatter: '{value}%'
            },
          },
          series: [{
            // 良品率趋势暂用假数据（95~99）
            data: [96.2, 97.5, 95.8, 98.1, 97.0, 98.6, 96.9],
            type: 'line',
            smooth: true,
            symbol: 'none',
            itemStyle: {
              color: 'rgba(254, 105, 184, 1)'
            },
            areaStyle: {
              // 【核心修改】使用 LinearGradient 实现从上(y=0)到下(y=1)的渐变
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1,
                [{
                  offset: 0,
                  color: 'rgba(254, 105, 184, 0.35)'
                }, // 顶部颜色
                {
                  offset: 1,
                  color: 'rgba(254, 105, 184, 0)'
                } // 底部颜色（透明）
                ])
            },
          }]
        });
        this.charts.goodRate = chart;
      });
    },
    initAndonChart() {
      let color1 = new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
        offset: 0,
        color: '#73E5F8'
      }, // 左颜色
      {
        offset: 1,
        color: '#38B6EE'
      } // 右颜色
      ])
      let color2 = new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
        offset: 0,
        color: '#57E17C'
      }, // 左颜色
      {
        offset: 1,
        color: '#16DA70'
      } // 右颜色
      ])
      let color3 = new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
        offset: 0,
        color: '#FFA0A0'
      }, // 左颜色
      {
        offset: 1,
        color: '#FF66BA'
      } // 右颜色
      ])
      const chartNode = this.getChartRef('andonChart');
      if (!chartNode || !chartNode.init) return;
      chartNode.init(echarts, chart => {
        chart.setOption({
          // 【调整】压缩安灯呼叫留白
          grid: {
            top: '2%',
            left: '0%',
            right: '2%',
            bottom: '2%',
            containLabel: true
          },
          animation: false,
          xAxis: {
            type: 'value',
            splitLine: false,
            axisLabel: {
              show: false
            }
          },
          yAxis: {
            type: 'category',
            data: ['设备故障', '物料短缺', '人员操作', '工艺调整', '其他原因'],
            axisLine: {
              show: false
            },
            axisTick: {
              show: false
            },
            axisLabel: {
              color: this.$store.state.getTextColor,
              fontSize: this.$store.state.yAxisLabelSize,
            }
          },
          series: [{
            type: 'bar',
            data: [100, 100, 100, 100, 100],
            barWidth: '25%',
            barGap: '-100%', // 调整柱形间的距离
            itemStyle: {
              color: this.currentSkin == 1 ? this.$store.state
                .barBackDark : this
                  .$store.state.barBackLight,
              borderRadius: [1, 1, 1, 1]
            },
            label: {
              show: false,
            }
          }, {
            type: 'bar',
            data: [5, 10, 15, 28, 42],
            barWidth: '25%',
            itemStyle: {
              color: function (params) {
                // 5种蓝色由深到浅
                const colorList = [
                  color1, // 最浅 (对应最后一个数据 5)
                  color1, // 浅色
                  color1, // 中等
                  color2, // 稍浅
                  color3, // 最深 (对应第一个数据 42)
                ];
                return colorList[params.dataIndex];
              },
              borderRadius: [1, 1, 1, 1]
            },
            label: {
              show: true,
              position: ['100%', -15],
              offset: [-20, 0],
              color: this.$store.state.getTextColor,
              formatter: '{c}%'
            }
          }]
        });
        this.charts.andon = chart;
      });
    },
    getAlarmData() {
      if (timerAlarm) {
        clearTimeout(timerAlarm)
      }
      timerAlarm = setTimeout(() => {
        this.getAlarmData()
      }, this.$store.state.PeriodTime)
      let endDay = this.todayStr
      let start = moment(endDay).add(-6, 'days').format("YYYY-MM-DD 00:00:00")
      let end = moment(endDay).format("YYYY-MM-DD 23:59:59")
      let dateArr = this.$getDaysBetween(start, end)
      // let url = "/api/FactoryModel/getEqParamRealTimeData?eqParamTypeId=" + this.$store.state
      // 	.BaoJingParamTypeId + "&EqId=0"
      // this.$http
      // 	.post(url)
      // 	.then(res => {
      // 		if (this.$isApiSuccess(res)) {
      // let result = this.$getApiData(res) || []
      // result = result.filter(a => {
      // 	return a.TagValue == 1 || a.TagValue == "1"
      // })
      let result = [{ //////
        ParamName: "传感器异常"
      }, {
        ParamName: "传感器异常"
      }, {
        ParamName: "传感器异常"
      }, {
        ParamName: "传感器异常"
      }, {
        ParamName: "机械故障"
      }, {
        ParamName: "机械故障"
      }, {
        ParamName: "机械故障"
      }, {
        ParamName: "电气问题"
      }, {
        ParamName: "电气问题"
      }, {
        ParamName: "电气问题"
      }, {
        ParamName: "电气问题"
      }, {
        ParamName: "其他"
      }, {
        ParamName: "其他"
      }]
      let result1 = result ? result : []
      let newList = this.$groupArr(result1, 'ParamName')
      this.AlarmList = result1
      let datas = []
      let colors = []
      for (let n in newList) {
        datas.push({
          name: n,
          value: newList[n].length
        })
      }
      datas.forEach((item, index) => {
        colors.push(colorList[index] ? colorList[index] : this.$getRandomColor())
      })
      const total = datas.reduce((sum, d) => sum + d.value, 0)
      if (!this.charts.alarm) {
        return
      }
      this.charts.alarm.setOption({
        title: {
          text: '{name|今日报警}\n{val|' + total + '}'
        },
        legend: {
          formatter: function (name) {
            const target = datas.find(item => item.name === name);
            if (target) {
              const percent = total == 0 ? 0 : Math.round(target.value / total * 100)
              return name + ' (' + percent + '%)';
            }
          }
        },
        color: colors,
        series: [{
          data: datas
        }]
      });
      // 	}
      // })
    },
    //缺陷类型分布
    getDefectTypeData() {
      if (timerDefectType) {
        clearTimeout(timerDefectType)
      }
      timerDefectType = setTimeout(() => {
        this.getDefectTypeData()
      }, this.$store.state.PeriodTime)
      let endDay = this.todayStr
      let start = moment(endDay).add(-6, 'days').format("YYYY-MM-DD 00:00:00")
      let end = moment(endDay).format("YYYY-MM-DD 23:59:59")
      let dateArr = this.$getDaysBetween(start, end)
      // let url = "/api/FactoryModel/getEqParamRealTimeData?eqParamTypeId=" + this.$store.state
      // 	.BaoJingParamTypeId + "&EqId=0"
      // this.$http
      // 	.post(url)
      // 	.then(res => {
      // 		if (this.$isApiSuccess(res)) {
      // let result = this.$getApiData(res) || []
      // result = result.filter(a => {
      // 	return a.TagValue == 1 || a.TagValue == "1"
      // })
      let result = [{ //////
        ParamName: "缺陷1"
      }, {
        ParamName: "缺陷1"
      }, {
        ParamName: "缺陷1"
      }, {
        ParamName: "缺陷1"
      }, {
        ParamName: "缺陷2"
      }, {
        ParamName: "缺陷2"
      }, {
        ParamName: "缺陷3"
      }, {
        ParamName: "缺陷3"
      }, {
        ParamName: "缺陷4"
      }, {
        ParamName: "缺陷4"
      }, {
        ParamName: "缺陷4"
      }, {
        ParamName: "缺陷5"
      }, {
        ParamName: "缺陷5"
      }]
      let result1 = result ? result : []
      let newList = this.$groupArr(result1, 'ParamName')
      this.AlarmList = result1
      let datas = []
      let colors = []
      for (let n in newList) {
        datas.push({
          name: n,
          value: newList[n].length
        })
      }
      datas.forEach((item, index) => {
        colors.push(colorList[index] ? colorList[index] : this.$getRandomColor())
      })
      this.charts.defectType.setOption({
        title: {
          text: ''
        },
        legend: {
          formatter: function (name) {
            const target = datas.find(item => item.name === name);
            if (target) {
              return name + ' (' + target.value + '%)';
            }
          }
        },
        color: colors,
        series: [{
          data: datas
        }]
      });
    },
    initAlarmChart() {
      const chartNode = this.getChartRef('alarmChart');
      if (!chartNode || !chartNode.init) return;

      const alarmData = [];
      chartNode.init(echarts, chart => {
        chart.setOption({
          animation: false,
          color: [],
          title: {
            text: '{name|今日报警}\n{val|0}',
            left: '35%',
            top: '50%',
            textAlign: 'center',
            textBaseline: 'middle',
            textStyle: {
              rich: {
                name: {
                  color: this.$store.state.getTextColor,
                  fontSize: 12,
                  lineHeight: 20
                },
                val: {
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: this.$store.state.getTextColor,
                  padding: [4, 0, 0, 0]
                }
              }
            }
          },
          tooltip: {
            trigger: 'item'
          },
          legend: {
            orient: 'vertical',
            right: '2%',
            top: 'center',
            itemGap: 12,
            itemWidth: 10,
            itemHeight: 10,
            icon: 'rect',
            textStyle: {
              color: this.$store.state.getTextColor,
              fontSize: 12
            },
            formatter: function (name) {
              const target = alarmData.find(item => item.name === name);
              if (target) {
                return name + ' (' + target.value + '%)';
              }
            }
          },

          series: [{
            name: '报警分类',
            type: 'pie',
            roseType: 'radius',
            radius: ['45%', '75%'],
            center: ['35%', '50%'],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 0
            },
            label: {
              show: true,
              color: this.$store.state.getTextColor,
              fontSize: 11,
              formatter: '{b}'
            },
            labelLine: {
              show: true,
              length: 8,
              length2: 12,
              lineStyle: {
                color: this.getLineColor()
              }
            },
            data: alarmData
          }]
        });
        this.charts.alarm = chart;
        this.getAlarmData()
      });
    },
    initDefectTypeChart() {
      return
      const chartNode = this.getChartRef('defectTypeChart');
      if (!chartNode || !chartNode.init) return;

      // const alarmData = [{
      // 		value: 15,
      // 		name: '传感器异常'
      // 	},
      // 	{
      // 		value: 10,
      // 		name: '机械故障'
      // 	},
      // 	{
      // 		value: 15,
      // 		name: '电气问题'
      // 	},
      // 	{
      // 		value: 22,
      // 		name: '物料问题'
      // 	},
      // 	{
      // 		value: 30,
      // 		name: '其他'
      // 	}
      // ];
      const alarmData = [];
      chartNode.init(echarts, chart => {
        chart.setOption({
          animation: false,
          // color: ['#3b82f6', '#ef4444', '#f59e0b', '#0ea5e9', '#8b5cf6'],
          color: [],
          title: {
            text: '{name|今日报警}\n{val|0}',
            left: '35%',
            top: '50%',
            textAlign: 'center',
            textBaseline: 'middle',
            textStyle: {
              rich: {
                name: {
                  color: this.$store.state.getTextColor,
                  fontSize: 12,
                  lineHeight: 20
                },
                val: {
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: this.$store.state.getTextColor,
                  padding: [4, 0, 0, 0]
                }
              }
            }
          },
          tooltip: {
            trigger: 'item'
          },
          legend: {
            orient: 'vertical',
            right: '2%',
            top: 'center',
            itemGap: 12,
            itemWidth: 10,
            itemHeight: 10,
            icon: 'rect',
            textStyle: {
              color: this.$store.state.getTextColor,
              fontSize: 12
            },
            formatter: function (name) {
              const target = alarmData.find(item => item.name === name);
              if (target) {
                return name + ' (' + target.value + '%)';
              }
            }
          },

          series: [{
            name: '缺陷类型',
            type: 'pie',
            roseType: 'radius',
            radius: ['45%', '75%'],
            center: ['35%', '50%'],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 0
            },
            label: {
              show: true,
              color: this.$store.state.getTextColor,
              fontSize: 11,
              formatter: '{b}'
            },
            labelLine: {
              show: true,
              length: 8,
              length2: 12,
              lineStyle: {
                color: this.getLineColor()
              }
            },
            data: alarmData
          }]
        });
        this.charts.defectType = chart;
        this.getDefectTypeData()
      });
    }
  }
};
</script>
<style scoped>
	@import '@/common/css/skin.less';

	.logo {
		display: flex;
		align-items: center;
		font-size: 26px;
		font-weight: bold;
		padding-left: 35px;
	}

	.logo-icon {
		/* background: #dc2626; */
		padding: 2px 8px;
		border-radius: 4px;
		margin-right: 10px;
		font-style: italic;
		display: flex;
		align-items: center;
	}

	.time-display {
		font-size: 21px;
		line-height: 22px;
		padding-right: 15px;
		z-index: 1;
	}

	.scutum-qiehuan21 {
		border: none;
	}

	.scutum-qiehuan21:active,
	.scutum-qiehuan21:hover,
	.scutum-qiehuan21:focus {
		border: none;
	}

	.main-content {
		flex: 2.4;
		display: flex;
		/* gap: 15px; */
		min-height: 0;
	}

	.main-content-col {
		flex-direction: column;
	}

	.main-content-top {
		flex: 1.6;
		display: flex;
		min-height: 0;
		overflow: hidden;
	}

	.left-panel {
		position: relative;
		width: 250px;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.chart-row-full {
		width: 100%;
		flex-shrink: 0;
	}




	.trend.up {
		color: #10b981;
		margin-left: 2px;
	}

	.trend.down {
		color: #ef4444;
	}

	.up-icon {
		width: 10px;
		height: 10px;

		background: linear-gradient(180deg, #9C0000 0%, rgba(255, 80, 82, 0) 100%);

	}
	.kpi-value{
		margin-top: 0;
	}
	.kpi-value.error {
		color: #ef4444;
	}

	.right-panel {
		flex: 1;
		display: flex;
		flex-direction: column;
		/* gap: 15px; */
		overflow: hidden;
		min-height: 0;
	}

	.chart-row {
		flex: 1;
		display: flex;
		/* gap: 15px; */
		min-height: 0;
	}

	.chart-box {
		position: relative;
		flex: 1;
		border-radius: 6px;
		display: flex;
		flex-direction: column;
		padding: 0;
		margin: 0 6px;
	}

	.chart-icon {
		position: absolute;
		top: -10px;
		left: 0;
		right: 0;
	}

	.chart-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 5px;
		flex-shrink: 0;
		padding: 10px 15px;
		box-sizing: border-box;
	}

	.chart-header .title {
		font-size: 20px;
		color: #bfbfbf;
	}

	.chart-header .title .scutumfont {
		margin-right: 8px;
		margin-left: 15px;
		font-size: 18px;
	}

	.tabs text {
		margin-left: 10px;
		font-size: 16px;
		color: rgba(190, 211, 255, 0.3);
		cursor: pointer;
		padding: 2px 6px;
		border-radius: 4px;
	}

	.tabs text.active {
		/* background: #1e293b; */
		color: #BED3FF;
	}

	/* 强制让 l-echart 完全撑满外层盒子，防止变小 */
	.chart-content {
		flex: 1;
		width: 100%;
		height: 100%;
		position: relative;
		min-height: 0;
		padding: 15px;
		box-sizing: border-box;
	}

	.chart-row-full .chart-content {
		padding-top: 0;
	}

	.no-data-chart {
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		bottom: 0;
		z-index: 1;
		background: #262639;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 17px;
		color: #8b8b8b;
	}

	.chart-content ::v-deep .l-echart {
		position: absolute;
		top: 0;
		left: 0;
		width: 100% !important;
		height: 100% !important;
	}

	.footer-devices {
		position: relative;
		flex: 1;
		display: flex;
		/* gap: 15px; */
		padding: 0 15px 15px 15px;
		min-height: 0;
	}


	.state-block-container {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 4px;
	}

	.state-block-container-6 {
		flex-wrap: wrap;
		justify-content: space-between;
	}

	.state-block-container-6 .state-block-item {
		width: calc(33.33% - 4px);
		padding: 14px 0;
		box-sizing: border-box;
		border-radius: 4px;
		margin: 3px 0;
	}

	.state-block-item {
		padding: 15px 0;
		width: 63px;
		color: #fff;
		font-size: 16px;
		font-weight: normal;
		text-align: center;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
	}

	.state-block-num {
		width: 100%;
		font-size: 22px;
		overflow: hidden;
		font-weight: bold;
	}

	.state-block-item-3010 {
		background-color: #388dff;
	}

	.state-block-item-3020 {
		background-color: #10b981;
	}

	.state-block-item-3030 {
		background-color: #ef4444;
	}

	.state-block-item-3040 {
		background-color: #9aa7ba;
	}

	.state-block-item-3050 {
		background-color: #f59e0b;
	}

	.state-block-item-3060 {
		background-color: #8b5cf6;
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

	.loading-text {
		color: #333;
		display: flex;
		align-items: center;
		justify-content: center;
		position: absolute;
		left: 0;
		right: 0;
		top: 0;
		bottom: 0;
	}

	.monitor-card {
		min-height: 0;
		overflow: hidden;
		-webkit-text-size-adjust: 100%;
		text-size-adjust: 100%;

		.table-head {
			height: 48px;
			font-size: 22px;
			flex-shrink: 0;
		}

		.table-body {
			flex: 1;
			min-height: 0;
			height: auto;
			display: flex;
			flex-direction: column;
			overflow: hidden;
		}

		.table-row {
			flex: 1 1 0;
			min-height: 0;
			height: auto;
			font-size: 22px;
			padding: 0;
			align-items: center;
			line-height: normal;
			overflow: hidden;
			box-sizing: border-box;
		}
	}

	.monitor-title {
		display: flex;
		align-items: center;
	}

	.state-num-container {
		display: flex;
		align-items: center;
		margin-left: 24px;
	}

	.state-num-item {
		position: relative;
		margin-right: 22px;
		margin-left: 15px;
		font-size: 16px;
		line-height: 20px;
		display: flex;
		align-items: center;
	}

	.state-num-item:before {
		position: absolute;
		content: '';
		width: 10px;
		height: 12px;
		top: 50%;
		left: -15px;
		transform: translateY(-50%);
		border-radius: 16px;
	}

	.state-num-item-wo-200:before {
		background-color: #7c3aed;
	}

	.state-num-item-wo-210:before {
		background-color: #10b981;
	}

	.state-num-item-wo-220:before {
		background-color: #ca8a04;
	}

	.roll-progress-wrap {
		display: flex;
		align-items: center;
		margin-left: auto;
		flex-shrink: 0;
	}

	.roll-countdown {
		margin-left: 8px;
		font-size: 14px;
		min-width: 28px;
		line-height: 14px;
		opacity: 0.85;
	}

	.roll-progress {
		position: relative;
		width: 100px;
		height: 14px;
		display: flex;
		align-items: center;
		flex-shrink: 0;
		box-sizing: border-box;
		background: linear-gradient(
			180deg,
			transparent calc(50% - 1.5px),
			rgba(180, 200, 230, 0.28) calc(50% - 1.5px),
			rgba(180, 200, 230, 0.28) calc(50% + 1.5px),
			transparent calc(50% + 1.5px)
		);
	}

	.roll-progress-fill {
		position: relative;
		height: 3px;
		width: 0;
		min-width: 0;
		border-radius: 2px;
		background: linear-gradient(90deg, #0b3d9e 0%, #1a6dff 35%, #1fd6ff 78%, #e8fbff 100%);
		box-shadow: 0 0 6px rgba(31, 214, 255, 0.55);
	}

	.roll-progress-dot {
		position: absolute;
		right: -5px;
		top: 50%;
		transform: translateY(-50%);
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #fff;
		box-shadow:
			0 0 0 3px rgba(120, 220, 255, 0.35),
			0 0 8px 2px rgba(80, 210, 255, 0.75),
			0 0 14px 4px rgba(40, 180, 255, 0.35);
	}

	.status-text {
		font-size: 22px;
		font-weight: 600;
	}

	.cell-tag {
		display: inline-block;
		min-width: 72px;
		padding: 2px 8px;
		border-radius: 4px;
		line-height: 24px;
		font-size: 18px;
		box-sizing: border-box;
	}

	.cell-tag-date {
		font-size: inherit;
	}

	.cell-tag-metric {
		min-width: 125px;
	}

	.cell-tag-warn {
		background: #f59e0b;
		color: #fff;
	}

	.cell-tag-overdue {
		background: #ef4444;
		color: #fff;
	}

	.cell-tag-green {
		background: #75bd42;
		color: #000;
	}

	.cell-tag-yellow {
		background: #fef3c7;
		color: #92400e;
	}

	.cell-tag-red {
		background: #fee2e2;
		color: #991b1b;
	}

	.cell-tag-gray {
		background: #f3f4f6;
		color: #6b7280;
	}

	.yield-col {
		padding: 0 8px;
		box-sizing: border-box;
	}

	.yield-bar-wrap {
		position: relative;
		width: 100%;
		height: 28px;
		display: flex;
		align-items: center;
	}

	.yield-bar-bg {
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		transform: translateY(-50%);
		height: 28px;
		background: #e8edf5;
		border-radius: 4px;
		overflow: hidden;
	}

	.yield-bar-fill {
		height: 100%;
		background: #9ca3af;
		border-radius: 4px;
		min-width: 0;
		transition: width 0.3s ease;

		&.cell-tag-green {
			background: #75bd42;
		}

		&.cell-tag-yellow {
			background: #f59e0b;
		}

		&.cell-tag-red {
			background: #ef4444;
		}

		&.cell-tag-gray {
			background: #9ca3af;
		}
	}

	.yield-bar-text {
		position: relative;
		z-index: 1;
		width: 100%;
		text-align: center;
		font-size: 18px;
		line-height: 28px;
		color: #111;
		pointer-events: none;
		white-space: nowrap;
	}

	.table-col {
		display: flex;
		align-items: center;
		justify-content: center;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.table-head .table-col {
		justify-content: center;
		text-align: center;
		padding-left: 0;
		padding-right: 0;
	}

	.table-col-left {
		justify-content: flex-start;
		text-align: left;
		padding-left: 6px;
		box-sizing: border-box;
	}
</style>
<style scoped lang="less">
	// 深色模式
	.screen-wrapper-1 {
		.logo {
			padding-left: 35px;
		}

		.dashboard-container {
			background-color: #0b1120;
			color: #fff;
		}

		.time-display,
		.device-name,
		.device-status,
		.detail-item .label {
			color: #fff;
		}

		.time-display {
			padding-top: 20px;
		}

		.chart-box,
		.left-panel,
		.no-data-chart {
			background: #262639;
		}

		.device-top:after {
			background-image: linear-gradient(to right, #6379b0, #162737);
		}

		.loading-text {
			color: #bfbfbf;
		}

		.monitor-card {
			.table-out {
				background-color: #262639;
			}

			.table-head {
				color: #e8eef8;
				background-color: #3a4a6e;
			}

			.table-row {
				color: #e8eef8;
				border-bottom-color: rgba(100, 120, 160, 0.35);
			}

			.table-col {
				color: inherit;
			}

			.cell-tag-green {
				background: #2f6b1f;
				color: #e8e8f0;
			}

			.cell-tag-yellow {
				background: #8a6a10;
				color: #e8e8f0;
			}

			.cell-tag-red {
				background: #8b2a2a;
				color: #e8e8f0;
			}

			.cell-tag-gray {
				background: #3a3a52;
				color: #c8c8d0;
			}

			.cell-tag-overdue {
				background: #c62828;
				color: #fff;
			}

			.yield-bar-bg {
				background: #3a3a52;
			}

			.yield-bar-fill {
				background: #4b4b63;

				&.cell-tag-green {
					background: #2f6b1f;
				}

				&.cell-tag-yellow {
					background: #8a6a10;
				}

				&.cell-tag-red {
					background: #8b2a2a;
				}

				&.cell-tag-gray {
					background: #4b4b63;
				}
			}

			.yield-bar-text {
				color: #e8e8f0;
			}
		}
		.kpi-card {
			padding: 10px 15px 0;
		}
	}

	/* 浅色模式 */
	.screen-wrapper-2 {
		.logo {
			padding-left: 0;
		}

		.back-img {
			display: none !important;
		}

		.dashboard-container {
			background-color: #edf3fa;
			color: #000;
		}

		.device-name,
		.device-status,
		.detail-item .label {
			color: #000;
		}

		.time-display {
			color: #333;
		}

		.detail-item {
			color: #000;
		}


		.no-data-chart {
			background: #fff;
		}

		.chart-icon {
			display: none;
		}

		.chart-box {
			padding: 0;
			background-color: inherit;
		}

		.no-data-chart {
			border-radius: 10px;
		}

		.chart-header {
			position: relative;
			background-color: #fff;
			border-radius: 10px;
			box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.05);
		}

		.chart-header:before {
			position: absolute;
			content: '';
			left: 0px;
			top: 10px;
			bottom: 10px;
			width: 2px;
			background-color: #c40b16;
			border-radius: 2px;

		}

		.chart-content {
			background-color: #fff;
			border-radius: 10px;
		}

		.device-card {
			position: relative;
			background: #fff;
			border-radius: 10px;
		}


		.kpi-title {
			position: relative;
			color: #42567e
		}

		.kpi-title:before {
			content: '';
			position: absolute;
			left: -15px;
			top: -2px;
			bottom: -2px;
			width: 2px;
			background-color: #c40b16;
			border-radius: 2px;
		}

		.left-panel {
			padding: 0;
			// gap: 10px;
		}

		.kpi-target {
			color: #666;
		}

		.kpi-card {
			border: none;
			padding: 10px 15px;
			background-color: #fff;
			border-radius: 10px;
			margin-bottom: 12px;
		}

		.kpi-card:last-of-type {
			margin-bottom: 0;
		}

		.chart-header .title {
			color: #333;
		}

		.trend.down {
			color: #c92929;
		}

		.trend.up {
			color: #07a16e;
		}

		.monitor-card {
			.table-out {
				background-color: #fff;
			}

			.table-head {
				color: #1a2b4a;
				background-color: #e8eef8;
			}

			.table-row {
				color: #1a2b4a;
				border-bottom-color: rgba(117, 189, 66, 0.35);
			}

			.table-col {
				color: inherit;
			}

			.cell-tag-green {
				background: #75bd42;
				color: #111;
			}

			.cell-tag-yellow {
				background: #f59e0b;
				color: #111;
			}

			.cell-tag-red {
				background: #ef4444;
				color: #fff;
			}

			.cell-tag-gray {
				background: #e5e7eb;
				color: #374151;
			}

			.cell-tag-overdue {
				background: #ef4444;
				color: #fff;
			}

			.yield-bar-bg {
				background: #e8edf5;
			}

			.yield-bar-fill {
				&.cell-tag-green {
					background: #75bd42;
				}

				&.cell-tag-yellow {
					background: #f59e0b;
				}

				&.cell-tag-red {
					background: #ef4444;
				}

				&.cell-tag-gray {
					background: #9ca3af;
				}
			}

			.yield-bar-text {
				color: #111;
			}

			.roll-progress {
				background: linear-gradient(
					180deg,
					transparent calc(50% - 1.5px),
					rgba(80, 120, 170, 0.25) calc(50% - 1.5px),
					rgba(80, 120, 170, 0.25) calc(50% + 1.5px),
					transparent calc(50% + 1.5px)
				);
			}

			.roll-progress-fill {
				background: linear-gradient(90deg, #1a5fcc 0%, #1a8fff 35%, #1fd6ff 78%, #e8fbff 100%);
			}
		}
	}
</style>