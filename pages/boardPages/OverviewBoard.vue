<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board :boardName="boardName"></header-board>
			<view class="main-content">
				<view class="left-panel" style="margin-right: 6px;width: 300px;">
					<view class='chart-icon' style="left: -75%;">
						<image :src="chartIcon" style="width:100%;height:4px;"></image>
					</view>
					<!-- 	<view class="kpi-card" v-for="(kpi, index) in kpiList" :key="index">
						<view class="kpi-title">{{ kpi.title }}</view>
						<view :class="['kpi-value', { error: kpi.isError }]">
							{{ kpi.value }}
							<text :class="['trend', kpi.trendDirection]">
								{{ kpi.trendValue }}
								<image :src="green0Icon" v-if="kpi.trendDirection === 'up'"
									style="width:8px;height:12px;margin-left: 3px;"></image>
								<image :src="red0Icon" v-else style="width:8px;height:12px;margin-left: 3px"></image>
							</text>
						</view>
					</view> -->
					<view class="kpi-card" style="justify-content: flex-start;">
						<view class="kpi-title">当日生产综合效率</view>
						<view :class="['kpi-value' ,{ error: false }]"
							:style="{color:KpiObj.Ope?getColorOpe(KpiObj.Ope):'#000'}">
							{{KpiObj.Ope}}%
							<text :class="['trend',KpiObj.OpeTrendColor]">
								{{KpiObj.OpeTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.OpeTrendColor=='green'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本周平均: </text> <text
								:style="{color:KpiObj.OpeAvg?getColorOpe(KpiObj.OpeAvg):'#000'}">{{KpiObj.OpeAvg}}%</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;">
						<view class="kpi-title">当日设备综合效率</view>
						<view :class="['kpi-value' ]" :style="{color:KpiObj.Oee?getColorOee(KpiObj.Oee):'#000'}">
							{{KpiObj.Oee}}%
							<text :class="['trend',KpiObj.OeeTrendColor]">
								{{KpiObj.OeeTrendValue}}%
								<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.OeeTrendColor=='green'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本周平均: </text> <text
								:style="{color:KpiObj.OeeAvg?getColorOee(KpiObj.OeeAvg):'#000'}">
								{{KpiObj.OeeAvg}}%</text></view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;">
						<view class="kpi-title">当日工单完工入库率</view>
						<view :class="['kpi-value' ]"
							:style="{color:KpiObj.QualityRate?getColorQualityRate(KpiObj.QualityRate):'#000'}">
							{{KpiObj.QualityRate}}%
							<text :class="['trend',KpiObj.QualityRateTrendColor]">
								{{KpiObj.QualityRateTrendValue}}%
								<i class="scutumfont scutum-xiangshang4"
									v-if="KpiObj.QualityRateTrendColor=='green'"></i>
								<i class="scutumfont scutum-xiangxia4" v-else></i>
							</text>
						</view>
						<view class="kpi-target"><text>本周平均: </text> <text
								:style="{color:KpiObj.QualityRateAvg?getColorQualityRate(KpiObj.QualityRateAvg):'#000'}">{{KpiObj.QualityRateAvg}}%</text>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;">
						<view class="kpi-title">生产任务概览</view>
						<view :class="['kpi-value']">
							<view class='state-block-container'>
								<view class="state-block-item state-block-item-purple">
									<view class="state-block-num">{{WaitingNum}}</view>
									<view>待生产</view>
								</view>
								<view class="state-block-item state-block-item-green1">
									<view class="state-block-num">{{RunningNum}}</view>
									<view>生产中</view>
								</view>
								<view class="state-block-item state-block-item-orange">
									<view class="state-block-num">{{SuspendNum}}</view>
									<view>暂停中</view>
								</view>
								<view class="state-block-item state-block-item-gray1">
									<view class="state-block-num">{{FinishNum}}</view>
									<view>已完成</view>
								</view>
							</view>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;">
						<view class="kpi-title">设备运行概览</view>
						<view :class="['kpi-value' ]">
							<view class='state-block-container'>
								<view class="state-block-item state-block-item-blue">
									<view class="state-block-num">{{state_3010_len}}</view>
									<view>待机</view>
								</view>
								<view class="state-block-item state-block-item-green">
									<view class="state-block-num">{{state_3020_len}}</view>
									<view>生产</view>
								</view>
								<view class="state-block-item state-block-item-red">
									<view class="state-block-num">{{state_3030_len}}</view>
									<view>故障</view>
								</view>
								<view class="state-block-item state-block-item-gray">
									<view class="state-block-num">{{state_3040_len}}</view>
									<view>未开机</view>
								</view>
							</view>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;flex: 2;">
						<view class="kpi-title">生产异常TOP</view>
						<view :class="['kpi-value' ]">
							<view class="chart-content" style="height: 180px;padding: 0;">
								<l-echart ref="andonChart"></l-echart>
							</view>
						</view>
					</view>
				</view>

				<view class="right-panel">
					<view class="chart-row">
						<view class="chart-box" style="margin-bottom: 12px;">
							<view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header">
								<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>本周综合指标</text>

							</view>
							<view class="chart-content">
								<l-echart ref="totalChart"></l-echart>
							</view>
						</view>

						<view class="chart-box" style="margin-bottom: 12px;">
							<view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header">
								<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>产量趋势</text>

							</view>
							<view class="chart-content">
								<l-echart ref="outputChart"></l-echart>
							</view>
						</view>

						<view class="chart-box" style="margin-bottom: 12px;margin-right: 0;">
							<view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header">
								<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>工单完工入库率趋势</text>

							</view>
							<view class="chart-content">
								<l-echart ref="goodRateChart"></l-echart>
							</view>
						</view>
					</view>

					<view class="chart-row">
						<view class="chart-box">
							<view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header"><text class="title"><i
										class="scutumfont scutum-zhuzhuangtu"></i>稼动率趋势</text></view>
							<view class="chart-content">
								<l-echart ref="timeOeeChart"></l-echart>
							</view>
						</view>
						<view class="chart-box">
							<view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header"><text class="title"><i
										class="scutumfont scutum-zhuzhuangtu"></i>性能效率趋势</text></view>
							<view class="chart-content">
								<l-echart ref="performanceChart"></l-echart>
							</view>
						</view>
						<view class="chart-box" style="margin-right: 0;">
							<view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header"><text class="title"><i
										class="scutumfont scutum-zhuzhuangtu"></i>设备综合效率趋势</text></view>
							<view class="chart-content">
								<l-echart ref="oeeChart"></l-echart>
							</view>
						</view>

					</view>
				</view>
			</view>
			<!-- 
			<view class="footer-devices">
				<view class="chart-row">
					<view class="chart-box" style="margin-left: 0;">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header"><text class="title"><i
									class="scutumfont scutum-andenghujiao"></i>生产异常TOP</text></view>
						<view class="chart-content">
							<l-echart ref="andonChart"></l-echart>
						</view>
					</view>
					<view class="chart-box">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header"><text class="title"><i
									class="scutumfont scutum-gantanhao1"></i>设备报警分布</text></view>
						<view class="chart-content">
							<l-echart ref="alarmChart"></l-echart>
							<view v-show="AlarmList.length==0" class='no-data-chart'>暂无报警</view>
						</view>
					</view>
					<view class="chart-box" style="margin-right: 0;">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header"><text class="title"><i
									class="scutumfont scutum-gantanhao1"></i>缺陷类型分布</text></view>
						<view class="chart-content">
							<l-echart ref="defectTypeChart"></l-echart>
						</view>
					</view>

				</view>
			</view> -->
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
				// 轮播间隔（毫秒）
				intervalDevice: 10 * 1000,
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
				state_3010_len: 0,
				state_3020_len: 0,
				state_3030_len: 0,
				state_3040_len: 0,
				WaitingNum: 0,
				RunningNum: 0,
				SuspendNum: 0,
				FinishNum: 0,
			};
		},
		computed: {
			displayList() {
				const len = this.deviceList.length;

				// 1. 如果长度小于等于3，直接返回全部
				if (len <= 3) {
					return this.deviceList;
				}

				// 2. 如果超过3个，利用取模运算实现循环读取
				const result = [];
				for (let i = 0; i < 3; i++) {
					const targetIndex = (this.startIndex + i) % len;
					result.push(this.deviceList[targetIndex]);
				}
				return result;
			}
		},
		onLoad(option) {
			this.boardName = option.name
			this.AreaCode = option.AreaCode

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
			//生产综合效率
			getColorOpe(value) {
				let color = '#000'
				if (value < 60 || value == 100) {
					color = "#ff4b54"
				} else if (value >= 60 && value <= 85) {
					color = "#e6be38"
				} else if (value > 85) {
					color = "#07a16e"
				}
				return color
			},
			getColorRadar(name, value) {
				let color;
				if (name == "生产综合效率") {
					if (value < 60 || value == 100) {
						color = 'dataRed'
					} else if (value >= 60 && value <= 85) {
						color = 'dataYellow'
					} else if (value > 85) {
						color = 'dataGreen'
					}
				} else if (name == "设备综合效率") {
					if (value < 60) {
						color = 'dataRed'
					} else if (value >= 60 && value <= 85) {
						color = 'dataYellow'
					} else if (value > 85) {
						color = 'dataGreen'
					}
				} else if (name == "工单完工入库率") {
					if (value < 95) {
						color = 'dataRed'
					} else if (value >= 95 && value <= 99) {
						color = 'dataYellow'
					} else if (value > 99) {
						color = 'dataGreen'
					}
				} else if (name == "计划达成率") {
					if (value < 85) {
						color = 'dataRed'
					} else if (value >= 85 && value <= 92) {
						color = 'dataYellow'
					} else if (value > 92) {
						color = 'dataGreen'
					}
				}
				return color
			},
			//设备综合效率
			getColorOee(value) {
				let color = '#000'
				if (value < 60) {
					color = "#ff4b54"
				} else if (value >= 60 && value <= 85) {
					color = "#e6be38"
				} else if (value > 85) {
					color = "#07a16e"
				}
				return color
			},
			//工单完工入库率
			getColorQualityRate(value) {
				let color = '#000'
				if (value < 95) {
					color = "#ff4b54"
				} else if (value >= 95 && value <= 99) {
					color = "#e6be38"
				} else if (value > 99) {
					color = "#07a16e"
				}
				return color
			},
			//计划达成率
			getColorAttainmentRate(value) {
				let color = '#000'
				if (value < 85) {
					color = "#ff4b54"
				} else if (value >= 85 && value <= 92) {
					color = "#e6be38"
				} else if (value > 92) {
					color = "#07a16e"
				}
				return color
			},
			getArea() {
				if (!this.AreaCode) {
					return
				}
				this.$http.post("/api/FactoryModel/GetAreaList", "{}").then(res => {
					if (res.data.status == 200) {
						let result = JSON.parse(res.data.data).Collection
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
							this.getAreaPeriodKpi()
							this.getDevices()
							this.getWorkOrders()
						}
					} else {
						uni.hideLoading({})
					}
				})
			},
			getChangePercent(val0, val1) { //val0当前值 ，val1本周平均
				let p = val1 == 0 ? 0 : parseFloat(((val0 - val1) / val1 * 100).toFixed(2))
				return p
			},
			getAreaDailyKpi() {
				let doc = this
				Promise.all([this.getTodayKpi(), this.getYesTodayKpi(), this.getWeekPeriodKpi()]).then(([result1, result2,
					result3
				]) => {
					if (timerDaily) {
						clearTimeout(timerDaily)
					}
					timerDaily = setTimeout(() => {
						this.getAreaDailyKpi()
					}, this.$store.state.dailyTime)
					result1.Ope = result1.Ope && result1.Ope <= 100 ? result1.Ope : result1.Ope && result1.Ope >
						100 ? 100 : 0
					result2.Ope = result2.Ope && result2.Ope <= 100 ? result2.Ope : result2.Ope && result2.Ope >
						100 ? 100 : 0
					this.KpiObj = result1
					this.KpiObj.Ope = this.KpiObj.Ope ? parseFloat(this.KpiObj.Ope.toFixed(2)) : 0
					//本周平均综合效率
					let arrOpe = result3.map(a => {
						return a.Ope ? a.Ope : 0
					})
					let OpeAvg = arrOpe.length == 0 ? 0 : arrOpe.reduce((sum, current) => sum + current, 0) /
						arrOpe.length
					this.KpiObj.OpeAvg = OpeAvg <= 100 ? parseFloat(OpeAvg.toFixed(2)) : 100
					//比较综合效率
					let Ope0 = result1.Ope ? parseFloat(result1.Ope.toFixed(2)) : 0
					let Ope1 = this.KpiObj.OpeAvg
					let OpeTrendValue = 0
					let OpeChangePercent = this.getChangePercent(Ope0, Ope1)
					if (OpeChangePercent >= 0) {
						this.KpiObj.OpeTrend = 'up'
						OpeTrendValue = OpeChangePercent
						this.KpiObj.OpeTrendColor = 'green'
					} else if (OpeChangePercent < 0 && OpeChangePercent > -3) {
						this.KpiObj.OpeTrend = 'down'
						OpeTrendValue = -OpeChangePercent
						this.KpiObj.OpeTrendColor = 'yellow'
					} else {
						this.KpiObj.OpeTrend = 'down'
						OpeTrendValue = -OpeChangePercent
						this.KpiObj.OpeTrendColor = 'red'
					}
					this.KpiObj.OpeTrendValue = OpeTrendValue

					//本周平均设备综合效率
					let arrOee = result3.map(a => {
						return a.Oee ? a.Oee : 0
					})
					let OeeAvg = arrOee.length == 0 ? 0 : arrOee.reduce((sum, current) => sum + current, 0) /
						arrOee.length
					this.KpiObj.OeeAvg = OeeAvg <= 100 ? parseFloat(OeeAvg.toFixed((2))) : 100
					this.KpiObj.Oee = this.KpiObj.Oee ? parseFloat(this.KpiObj.Oee.toFixed(2)) : 0
					//比较设备综合效率
					let Oee0 = result1.Oee ? parseFloat(result1.Oee.toFixed(2)) : 0
					let Oee1 = this.KpiObj.OeeAvg
					let OeeTrendValue = 0
					let OeeChangePercent = this.getChangePercent(Oee0, Oee1)
					if (OeeChangePercent >= 0) {
						this.KpiObj.OeeTrend = 'up'
						OeeTrendValue = OeeChangePercent
						this.KpiObj.OeeTrendColor = 'green'
					} else if (OeeChangePercent < 0 && OeeChangePercent > -3) {
						this.KpiObj.OeeTrend = 'down'
						OeeTrendValue = -OeeChangePercent
						this.KpiObj.OeeTrendColor = 'yellow'
					} else {
						this.KpiObj.OeeTrend = 'down'
						OeeTrendValue = -OeeChangePercent
						this.KpiObj.OeeTrendColor = 'red'
					}
					this.KpiObj.OeeTrendValue = OeeTrendValue

					//本周平均工单完工入库
					let arrQualityRate = result3.map(a => {
						return a.QualityRate ? a.QualityRate : 0
					})
					let QualityRateAvg = arrQualityRate.length == 0 ? 0 : arrQualityRate.reduce((sum, current) =>
						sum + current, 0) / arrQualityRate.length
					this.KpiObj.QualityRateAvg = QualityRateAvg <= 100 ? parseFloat(QualityRateAvg.toFixed((2))) :
						100
					this.KpiObj.QualityRate = this.KpiObj.QualityRate ? parseFloat(this.KpiObj.QualityRate.toFixed(
						2)) : 0
					//比较工单完工入库率
					let QualityRate0 = result1.QualityRate ? parseFloat(result1.QualityRate.toFixed(2)) : 0
					let QualityRate1 = this.KpiObj.QualityRateAvg
					let QualityRateTrendValue = 0
					let QualityRateChangePercent = this.getChangePercent(QualityRate0, QualityRate1)
					if (QualityRateChangePercent >= 0) {
						this.KpiObj.QualityRateTrend = 'up'
						QualityRateTrendValue = QualityRateChangePercent
						this.KpiObj.QualityRateTrendColor = 'green'
					} else if (QualityRateChangePercent < 0 && QualityRateChangePercent > -3) {
						this.KpiObj.QualityRateTrend = 'down'
						QualityRateTrendValue = -QualityRateChangePercent
						this.KpiObj.QualityRateTrendColor = 'yellow'
					} else {
						this.KpiObj.QualityRateTrend = 'down'
						QualityRateTrendValue = -QualityRateChangePercent
						this.KpiObj.QualityRateTrendColor = 'red'
					}
					this.KpiObj.QualityRateTrendValue = QualityRateTrendValue

					//本周平均计划达成率
					let arrAttainmentRate = result3.map(a => {
						return a.AttainmentRate ? a.AttainmentRate : 0
					})
					let AttainmentRateAvg = arrAttainmentRate.length == 0 ? 0 : arrAttainmentRate.reduce((sum,
							current) =>
						sum + current, 0) / arrAttainmentRate.length
					this.KpiObj.AttainmentRateAvg = AttainmentRateAvg <= 100 ? parseFloat(AttainmentRateAvg
						.toFixed((2))) : 100
					//雷达图
					//综合效率
					let AvgOpe = this.KpiObj.OpeAvg
					//设备综合效率
					let AvgOee = this.KpiObj.OeeAvg
					//工单完工入库率
					let GoodRateee = this.KpiObj.QualityRateAvg
					//计划达成率
					let AvgAttainmentRate = this.KpiObj.AttainmentRateAvg

					this.charts.totalRate.setOption({
						radar: [{
							indicator: [{
									text: "生产综合效率",
									max: 100,
									actualValue: parseFloat(AvgOpe.toFixed(2))
								},
								{
									text: "计划达成率",
									max: 100,
									actualValue: parseFloat(AvgAttainmentRate.toFixed(2))
								},
								{
									text: "工单完工入库率",
									max: 100,
									actualValue: parseFloat(GoodRateee.toFixed(
										2))
								},
								{
									text: "设备综合效率",
									max: 100,
									actualValue: parseFloat(AvgOee.toFixed(2))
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
								formatter: function(value, indicatorOpt) {
									// value 对应 indicator 中的 name
									// indicatorOpt 对应当前的 indicator 对象，可以拿到 actualValue
									let dataStyleName = doc.getColorRadar(value, indicatorOpt
										.actualValue);

									return '{title|' + value + '}\n{' + dataStyleName + '|' +
										indicatorOpt.actualValue + '%' + '}';
								},
								rich: {
									title: {
										backgroundColor: 'transparent', // 背景色
										color: this.$store.state.currentSkin == 1 ? "#BED3FF" :
											"#42567e", // 文字颜色
										fontSize: 16, // 字号
										align: 'center', // 居中对齐
										lineHeight: 25 // 行高，可用于控制两行文字的间距
									},
									data: {
										color: '#3b82f6', // 数值颜色（例如蓝色）
										fontSize: 16, // 数值字号稍大
										// fontWeight: 'bold', // 加粗
										align: 'center', // 居中对齐
										// backgroundColor: '#eff6ff', // 背景色
										padding: [4, 8], // 内边距 [上/下, 左/右]
										borderRadius: 4 // 圆角
									},
									dataRed: {
										color: '#ff4b54',
										fontSize: 16,
										// fontWeight: 'bold',
										align: 'center'
									},
									dataYellow: {
										color: '#e6be38',
										fontSize: 16,
										// fontWeight: 'bold',
										align: 'center'
									},
									dataGreen: {
										color: '#07a16e',
										fontSize: 16,
										// fontWeight: 'bold',
										align: 'center'
									}
								}
							},

						}, ],
						series: [{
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
									value: [parseFloat(AvgOpe.toFixed(2)),
										parseFloat(AvgAttainmentRate.toFixed(2)),
										parseFloat(GoodRateee.toFixed(2)),
										parseFloat(AvgOee.toFixed(2))
									],
									name: "b",
									label: {
										normal: {
											show: false,
											offset: [0, 10],
											formatter: function(params) {
												return params.value + '%';
											},
										},
									},
								},
							],
						}, ]
					})
				})
			},
			//今日
			getTodayKpi() {
				let start = this.$moment().format("YYYY-MM-DD")
				return new Promise(resolve => {
					this.$http.post("/api/PerfAnalysis/GetAreaDailyKpi?statsDateTime=" + start, JSON.stringify(this
						.AreaId)).then(res => {
						if (res.data.status == 200) {
							let result = res.data.data == 'null' ? {} : JSON.parse(res.data.data)
							result.AvailabilityRate = result.AvailabilityRate ? result.AvailabilityRate *
								100 : 0
							result.PerformanceRate = result.PerformanceRate ? result.PerformanceRate *
								100 : 0
							result.QualityRate = result.QualityRate ? result.QualityRate * 100 : 0
							result.Oee = result.Oee ? result.Oee * 100 : 0
							result.AttainmentRate = result.AttainmentRate ? result.AttainmentRate * 100 : 0
							result.Ope = result.Ope ? result.Ope * 100 : 0
							resolve(result)
						}
					})
				})
			},
			//昨日
			getYesTodayKpi() {
				let start = this.$moment().add(-1, "days").format("YYYY-MM-DD")
				return new Promise(resolve => {
					this.$http.post("/api/PerfAnalysis/GetAreaDailyKpi?statsDateTime=" + start, JSON.stringify(this
						.AreaId)).then(res => {
						if (res.data.status == 200) {
							let result = res.data.data == 'null' ? {} : JSON.parse(res.data.data)
							result.AvailabilityRate = result.AvailabilityRate ? result.AvailabilityRate *
								100 : 0
							result.PerformanceRate = result.PerformanceRate ? result.PerformanceRate *
								100 : 0
							result.QualityRate = result.QualityRate ? result.QualityRate * 100 : 0
							result.Oee = result.Oee ? result.Oee * 100 : 0
							result.AttainmentRate = result.AttainmentRate ? result.AttainmentRate * 100 : 0
							result.Ope = result.Ope ? result.Ope * 100 : 0
							resolve(result)
						}
					})
				})

			},

			//本周
			getWeekPeriodKpi() {
				let start = this.$moment().startOf('week').format("YYYY-MM-DD") //本周第一天--从周日开始
				let end = this.$moment().format("YYYY-MM-DD")
				return new Promise(resolve => {
					this.$http.post("/api/PerfAnalysis/GetAreaPeriodKpi?beginDateTime=" + start + "&endDateTime=" +
						end, JSON.stringify(this.AreaId)).then(res => {
						let result = res.data.data == 'null' ? [] : JSON.parse(res.data
							.data)
						result.forEach(item => {
							item.AvailabilityRate = item.AvailabilityRate ? item.AvailabilityRate *
								100 : 0
							item.PerformanceRate = item.PerformanceRate ? item.PerformanceRate *
								100 : 0
							item.QualityRate = item.QualityRate ? item.QualityRate * 100 : 0
							item.Oee = item.Oee ? item.Oee * 100 : 0
							item.AttainmentRate = item.AttainmentRate ? item.AttainmentRate * 100 :
								0
							item.Ope = item.Ope ? item.Ope * 100 : 0
						})
						resolve(result)
					})
				})
			},
			//近7日-曲线图
			getAreaPeriodKpi() {
				let doc = this
				let start = this.$moment().add(-6, "days").format("YYYY-MM-DD")
				let end = this.$moment().format("YYYY-MM-DD")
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
						if (res.data.status == 200) {
							let result = res.data.data == 'null' ? [] : JSON.parse(res.data
								.data)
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
							//设备综合效率
							this.charts.oee.setOption({
								xAxis: {
									data: dataX1,
								},
								series: [{
									data: dataY_Oee
								}]
							});
							//工单完工入库率
							this.charts.goodRate.setOption({
								xAxis: {
									data: dataX1,
								},
								series: [{
									data: dataY_good
								}]
							});
							//产量趋势
							this.getOutputData(dataX1, dataY_RealQty, dataY_PlanQty)
							//稼动率趋势
							this.getTimeOeeData(dataX1, dataY_Availability)
							//性能效率
							this.getPerformanceOeeData(dataX1, dataY_Performance)

						}
					})
				})

			},
			//设备运行概览
			getDevices() {
				let num = 0
				let num_3010 = 0
				let num_3020 = 0
				let num_3030 = 0
				let num_3040 = 0
				this.AreaId.forEach(item => {
					let url = "/Api/FactoryModel/GetWCSummaryByAreaId?areaId=" + item
					this.$http.post(url).then(res1 => {

						if (res1.data.status == 200) {
							let result1 = JSON.parse(res1.data.data)
							// 3010 待机;3020 生产; 3030 故障; 3040 未开机
							let state_3010 = result1.filter(a => {
								return a.WorkCenterStatus == 3010
							})
							let state_3020 = result1.filter(a => {
								return a.WorkCenterStatus == 3020
							})
							let state_3030 = result1.filter(a => {
								return a.WorkCenterStatus == 3030
							})
							let state_3040 = result1.filter(a => {
								return a.WorkCenterStatus == 3040
							})
							num_3010 = num_3010 + state_3010.length
							num_3020 = num_3020 + state_3020.length
							num_3030 = num_3030 + state_3030.length
							num_3040 = num_3040 + state_3040.length
						}
						if (num == this.AreaId.length - 1) {
							if (timerDevice) {
								clearTimeout(timerDevice)
							}
							timerDevice = setTimeout(() => {
								this.getDevices()
							}, this.$store.state.EqTime)
							this.state_3040_len = num_3040
							this.state_3010_len = num_3010
							this.state_3020_len = num_3020
							this.state_3030_len = num_3030
						} else {
							num = num + 1
						}
					}).catch(e => {
						if (timerDevice) {
							clearTimeout(timerDevice)
						}
						timerDevice = setTimeout(() => {
							this.getDevices()
						}, this.$store.state.EqTime)
					})
				})


			},
			getWorkOrders() {
				var sortFilter = {};
				var filters = [];
				filters.push({
					FieldName: 'AreaId',
					FieldValues: this.AreaId,
					Operator: 'or'
				});
				filters.push({
					FieldName: 'WorkOrderStatus',
					FieldValues: [200, 210, 220, 300],
					Operator: 'Or'
				});
				sortFilter.FilterConditions = filters;
				this.$http
					.post('/api/OrderMgmt/GetWorkOrderList', JSON.stringify(sortFilter))
					.then(res => {
						if (timerWorkOrder) {
							clearTimeout(timerWorkOrder)
						}
						timerWorkOrder = setTimeout(() => {
							this.getWorkOrders()
						}, this.$store.state.WorkOrderTime)
						if (res.data.status == 200) {
							let result = JSON.parse(res.data.data).Collection

							let wait = result.filter(a => {
								return a.WorkOrderStatus == 200
							})
							this.WaitingNum = wait.length
							let Running = result.filter(a => {
								return a.WorkOrderStatus == 210
							})
							this.RunningNum = Running.length
							let Suspend = result.filter(a => {
								return a.WorkOrderStatus == 220
							})
							this.SuspendNum = Suspend.length
							let today0 = this.$moment().format("YYYY-MM-DD ") + "00:00:00"
							let today1 = this.$moment().format("YYYY-MM-DD ") + "23:59:59"
							let Finish = result.filter(a => {
								return a.WorkOrderStatus == 300 && a.EndDateTime && moment(a
									.EndDateTime).isAfter(moment(today0)) && moment(today1).isAfter(a
									.EndDateTime)
							})
							this.FinishNum = Finish.length
						}
					})
			},
			setVisibleSubtitle(val) {
				this.showSubtitle = val
			},
			updateSkin() {
				// this.initTotalChart()
				this.charts.oee.setOption({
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
				this.charts.output.setOption({
					yAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor,
						}
					},
					xAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor
						}
					},
					series: [{
						itemStyle: {
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
								.$store
								.state.barBackLight,
							borderRadius: 0
						},
					},{
						label:{
							color:this.$store.state.getTextColor
						},
					} ]
				})
				this.charts.timeOee.setOption({
					yAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor,
						}
					},
					xAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor
						}
					},
					series: [{
						itemStyle: {
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
								.$store
								.state.barBackLight,
							borderRadius: 0
						},
					},{
						label:{
							color:this.$store.state.getTextColor
						},
					} ]
				})
				this.charts.performanceOee.setOption({
					yAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor,
						}
					},
					xAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor
						}
					},
					series: [{
						itemStyle: {
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
								.$store
								.state.barBackLight,
							borderRadius: 0
						},
					}, {
						label:{
							color:this.$store.state.getTextColor
						},
					}]
				})
				this.charts.goodRate.setOption({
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
				this.charts.andon.setOption({

					yAxis: {
						axisLabel: {
							color: this.$store.state.getTextColor
						}
					},
					series: [{
						itemStyle: {
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
								.$store
								.state.barBackLight,
							borderRadius: 0
						},
						label: {
							color: this.$store.state.getTextColor
						}
					}]
				})
				this.charts.alarm.setOption({
					title: {
						textStyle: {
							rich: {
								name: {
									color: this.$store.state.getTextColor,

								},
								val: {
									color: this.$store.state.getTextColor,
								}
							},
						},
					},
					legend: {
						textStyle: {
							color: this.$store.state.getTextColor,
						},
					},
					series: [{
						labelLine: {
							lineStyle: {
								color: this.getLineColor()
							}
						},
						label: {
							color: this.$store.state.getTextColor
						}
					}]
				})
				this.charts.defectType.setOption({
					title: {
						textStyle: {
							rich: {
								name: {
									color: this.$store.state.getTextColor,

								},
								val: {
									color: this.$store.state.getTextColor,
								}
							},
						},
					},
					legend: {
						textStyle: {
							color: this.$store.state.getTextColor,
						},
					},
					series: [{
						labelLine: {
							lineStyle: {
								color: this.getLineColor()
							}
						},
						label: {
							color: this.$store.state.getTextColor
						}
					}]
				})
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
				let dateArr = this.$getDaysBetween(start, end)
				let arrX = []
				dateArr.forEach(item => {
					arrX.push(moment(item).format("MM/DD"))
				})
				this.initAndonChart();
				this.initTotalChart(0, 0, 0, 0)
				this.initOEEChart([], [])
				this.initOutputChart(arrX, []);
				this.initgoodRateChart();
				this.initAlarmChart();
				this.initDefectTypeChart();
				// this.getWorkerOrder()
				this.getArea()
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
			// 			if (res.data.status == 200) {
			// 				let result = JSON.parse(res.data.data).Collection
			// 				this.WorkOrderList = result
			// 			}
			// 		})

			// },
			startRolling() {
				// 如果数据不够，没必要开定时器
				// if (this.deviceList.length <= 3) return;
				if (this.timer) {
					clearTimeout(this.timer)
				}
				this.timer = setInterval(() => {
					if (this.startIndex + 3 >= this.deviceList.length) {
						this.startIndex = 0;
					} else {
						this.startIndex += 1;
					}
				}, this.intervalDevice);
			},
			stopRolling() {
				if (this.timer) {
					clearInterval(this.timer);
					this.timer = null;
				}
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
							formatter: function(value, indicatorOpt) {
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

					}, ],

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
											formatter: function(params) {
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
								color: function(params) {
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
								color: function(params) {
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
				let doc=this
				// let dataY1 = [350, 360, 300, 380, 340, 350, 400]
				let dataY1 = [0, 0, 0, 0, 0, 0, 0]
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
							// data: [800, 800, 800, 800, 800, 800, 800],
							data: [0, 0, 0, 0, 0, 0, 0],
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
								color:this.$store.state.getTextColor,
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
				option0.series[1].label.formatter= (params=>{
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
			
				option1.series[1].label.formatter= (params=>{
					if (params.value > 0) {
						return parseFloat(Number(params.value).toFixed(2))+'%'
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
				option2.series[1].label.formatter= (params=>{
					if (params.value > 0) {
						return parseFloat(Number(params.value).toFixed(2))+'%'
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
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
							// data: [80, 85, 72, 80, 88, 96, 90],
							data: [0, 0, 0, 0, 0, 0, 0],
							type: 'line',
							smooth: true,
							symbol: 'none',
							itemStyle: {
								color: 'rgba(74, 119, 254, 1)'
							},
							areaStyle: {
								// 【核心修改】使用 LinearGradient 实现从上(y=0)到下(y=1)的渐变
								color: new echarts.graphic.LinearGradient(0, 0, 0, 1,
									[{
											offset: 0,
											color: 'rgba(74, 119, 254, 0.3)'
										}, // 顶部颜色
										{
											offset: 1,
											color: 'rgba(74, 119, 254, 0)'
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
								color: function(params) {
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD 00:00:00")
				let end = moment().format("YYYY-MM-DD 23:59:59")
				let dateArr = this.$getDaysBetween(start, end)
				// let url = "/api/FactoryModel/getEqParamRealTimeData?eqParamTypeId=" + this.$store.state
				// 	.BaoJingParamTypeId + "&EqId=0"
				// this.$http
				// 	.post(url)
				// 	.then(res => {
				// 		if (res.data.status == 200) {
				// let result = JSON.parse(res.data.data) != null ? JSON.parse(res.data.data) : []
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

				this.charts.alarm.setOption({
					title: {
						text: '{name|今日报警}\n{val|' + datas.length + '}'
					},
					legend: {
						formatter: function(name) {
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD 00:00:00")
				let end = moment().format("YYYY-MM-DD 23:59:59")
				let dateArr = this.$getDaysBetween(start, end)
				// let url = "/api/FactoryModel/getEqParamRealTimeData?eqParamTypeId=" + this.$store.state
				// 	.BaoJingParamTypeId + "&EqId=0"
				// this.$http
				// 	.post(url)
				// 	.then(res => {
				// 		if (res.data.status == 200) {
				// let result = JSON.parse(res.data.data) != null ? JSON.parse(res.data.data) : []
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
						formatter: function(name) {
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
				return
				const chartNode = this.getChartRef('alarmChart');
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
							formatter: function(name) {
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
							formatter: function(name) {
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
		font-size: 22px;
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

	.left-panel {
		position: relative;
		width: 250px;
		display: flex;
		flex-direction: column;
		overflow: hidden;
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

	.state-block-item {
		padding: 15px 0;
		width: 63px;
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
		font-size: 20px;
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
			padding-top: 15px;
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
	}
</style>