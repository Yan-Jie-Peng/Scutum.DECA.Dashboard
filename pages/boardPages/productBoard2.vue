<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board :boardName="boardName" :data-updated-at="dataUpdatedAt"></header-board>
			<view class="main-content" style="flex: 1;padding-bottom: 0;">
				<view class="right-panel " style="margin-right: 15px;">
					<view class="main-content" style="flex: 1;padding: 0;">

						<view class="kpi-card" style="justify-content: flex-start;">
							<view class="kpi-title">生产综合效率</view>
							<view class="chart-content">
								<l-echart ref="achievementState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin:0 0 15px 15px;">
							<view class="kpi-title">生产达成率</view>
							<view class="chart-content">
								<l-echart ref="totalState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin:0 0 15px 15px;">
							<view class="kpi-title">过程合格率</view>
							<view class="chart-content">
								<l-echart ref="goodState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 15px 15px; ">
							<view class="kpi-title">人均时产能UPPH</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								{{KpiObj.Upph?$safeFormatNumber(KpiObj.Upph):0}}
								<text :class="['trend',KpiObj.UpphTrendColor]">
									{{KpiObj.UpphTrendValue}}%
									<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.UpphTrend=='up'"></i>
									<i class="scutumfont scutum-xiangxia4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本月平均: </text> {{KpiObj.UpphAvg}}</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 15px;">
							<view class="kpi-title">每小时产出件数PPH</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								{{KpiObj.Pph?$safeFormatNumber(KpiObj.Pph):0}}
								<text :class="['trend',KpiObj.PphTrendColor]">
									{{KpiObj.PphTrendValue}}%
									<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.PphTrend=='up'"></i>
									<i class="scutumfont scutum-xiangxia4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本月平均: </text> {{KpiObj.PphAvg}}</view>
						</view>
					</view>
					<view class="footer-devices" style="flex: 4;padding: 0;">
						<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0px;">
							<!-- <view class='state-block-container'>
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
									<view>离线</view>
								</view>
							</view> -->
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
							<view class="kpi-value" style="margin-top: 50px;height: calc(100% - 50px);display:flex;flex-direction:column;min-height:0;">
								<view class="table-out">
									<view class='table-head'>
										<view class='table-col' style="flex:0.5;">序号</view>
										<view class='table-col' style="flex:1.2;">ERP工单号</view>
										<view class='table-col' style="flex:1.2">产品</view>
										<view class='table-col' style="flex:0.6">状态</view>
										<view class='table-col' style="flex:0.8">生产中心</view>
										<view class='table-col' style="flex:0.9">计划开始</view>
										<view class='table-col' style="flex:0.9">计划完成</view>
										<view class='table-col' style="flex:0.9">预计完成</view>
										<view class='table-col' style="flex:1.3">实际 / 理论产能</view>
										<view class='table-col' style="flex:1.8">良品数 / 报工数 / 总产量</view>
									</view>
									<view class="table-body" v-show="displayList.length>0">
										<view class="table-row" v-for="(item,index) in displayList" :key="index">
											<view class="table-col" style="flex:0.5;">{{ (startIndex + index) % WorkOrderList.length + 1 }}</view>
											<view class="table-col table-col-left" style="flex:1.2;display:block;">{{item.MfgOrderNo}}</view>
											<view class="table-col table-col-left" style="flex:1.2;display:block;">{{item.ProductCode}}</view>
											<view class="table-col" style="flex:0.6">
												<text class="status-text" :style="{color: item.statusColor}">{{item.statusName}}</text>
											</view>
											<view class="table-col table-col-left" style="flex:0.8;display:block;">{{item.WorkCenterName}}</view>
											<view class="table-col" style="flex:0.9">{{fmtShort(item.PlanStartAt)}}</view>
											<view class="table-col" style="flex:0.9">{{fmtShort(item.PlanEndAt)}}</view>
											<view class="table-col" style="flex:0.9">
												<view :class="['cell-tag', 'cell-tag-date', item.isEstOverdue ? 'cell-tag-overdue' : '']">
													{{fmtShort(item.EstCompleteAt)}}
												</view>
											</view>
											<view class="table-col" style="flex:1.3">
												<view :class="['cell-tag', 'cell-tag-metric', item.perfLevel]">{{item.perfText}}</view>
											</view>
											<view class="table-col yield-col" style="flex:1.8;">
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

									<view v-show="displayList.length==0" class='no-data-chart'
										style="margin-top: 64px;">暂无数据</view>
								</view>
							</view>

						</view>
					</view>

				</view>

				<view class="left-panel" style="width: 420px;">
					<view class="kpi-card" style="margin-bottom: 0;flex:1;padding: 0;min-height:0;overflow:hidden;">
						<view class="chart-header" style="margin-top: 0;">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>TOP5缺陷</text>
						</view>
						<view class="chart-content" style="margin-top: 0;padding: 6px;position: relative;flex:1;min-height:0;">
							<l-echart ref="andonChart"></l-echart>
							<view v-show="!defectTopHasData" class="no-data-chart">暂无数据</view>
						</view>
					</view>
					<!-- <view class="kpi-card" style="margin-bottom: 0;flex:3;margin-top: 15px;">
											<view class="kpi-title">生产异常</view>
											<view :class="['kpi-value']">
												<view class='operation-list-container'>
													<view class='operation-list-item'>
														<view class='operation-list-time'>
															<text class="operation-list-name">工单号：</text>
															<text class="operation-list-value">WO100011</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">产品：</text>
															<text class="operation-list-value">多功能插排</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">数量：</text>
															<text class="operation-list-value">50</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">异常原因：</text>
															<text class="operation-list-value">缺料</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">发生时间：</text>
															<text class="operation-list-value">2026/05/13 10:00</text>
														</view>
													</view>
													<view class='operation-list-item'>
														<view class='operation-list-time'>
															<text class="operation-list-name">工单号：</text>
															<text class="operation-list-value">WO100011</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">产品：</text>
															<text class="operation-list-value">多功能插排</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">数量：</text>
															<text class="operation-list-value">50</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">异常原因：</text>
															<text class="operation-list-value">缺料</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">发生时间：</text>
															<text class="operation-list-value">2026/05/13 10:00</text>
														</view>
													</view>
													<view class='operation-list-item'>
														<view class='operation-list-time'>
															<text class="operation-list-name">工单号：</text>
															<text class="operation-list-value">WO100011</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">产品：</text>
															<text class="operation-list-value">多功能插排</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">数量：</text>
															<text class="operation-list-value">50</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">异常原因：</text>
															<text class="operation-list-value">缺料</text>
														</view>
														<view class='operation-list-time'>
															<text class="operation-list-name">发生时间：</text>
															<text class="operation-list-value">2026/05/13 10:00</text>
														</view>
													</view>
					
												</view>
											</view>
										</view> -->
					<view class="kpi-card" style="margin-bottom: 0;flex:1;margin-top: 10px;padding: 0;">
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>生产综合效率</text>
						</view>
						<view class="chart-content" style="margin-top: 0;">
							<l-echart ref="AttainmentRateChart"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="margin-bottom: 0;flex:1;margin-top: 10px;padding: 0;">
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>生产达成率</text>
						</view>
						<view class="chart-content" style="margin-top: 0;">
							<l-echart ref="OpeChart"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="margin-bottom: 0;flex:1;margin-top: 10px;padding: 0;">
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>过程合格率</text>
						</view>
						<view class="chart-content" style="margin-top: 0;">
							<l-echart ref="QualityRateChart"></l-echart>
						</view>
					</view>

				</view>
			</view>
			<view class="footer-devices" style="flex:0"></view>
			<swiperNotice @visibleSubtitle="setVisibleSubtitle"></swiperNotice>
		</view>
	</view>
</template>

<script>
	let timerPeriod;
	let timerDevice;
	let timerOee;
	let timerOutPut;
	let timerAlarm;
	import moment from "@/common/js/moment.js"
	import {
		createBoardPoll
	} from '@/common/js/boardPoll.js'
	let backLine = require("@/common/images/icon9.png")
	let chartIcon = require("@/common/images/icon7.png")
	let green0Icon = require("@/common/images/green0.png")
	let red0Icon = require("@/common/images/red0.png")
	import * as echarts from 'echarts';
	const colorList = ['#3b82f6', '#fe69b8', '#ffd23e', '#afb6c8', '#55dc79', '#8b5cf6', '#c23531', '#00ff00', '#55007f',
		'#d48265',
		'#91c7ae', '#749f83', '#ca8622', '#bda29a', '#c4ccd3', '#224c90', '#ff5500', '#ffff00', '#55ffff', '#6e7074',
		'#546570',
	];
	let img1 = require("@/common/images/eq1.png")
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
				img1: img1,
				list1: [{}, {}],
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
				defectTopHasData: false,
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


				deviceList: [],
				WorkOrderList: [],
				currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2, //1 深色 ；2 浅色
				boardName: "",
				showSubtitle: false,
				dataUpdatedAt: '',
				todayStr: '',
				serverNow: '',
				AreaList: [],
				AreaCode: '',
				AreaId: "",
				KpiObj: {},
				useKpiMockData: false,
				kpiCodeMap: {
					Ope: 'Ope', // 生产综合效率
					ProdAchvRate: 'ProdAchvRate', // 生产达成率
					Ppr: 'Ppr', // 过程合格率
					Upph: 'Upph', // 人均时产能
					Pph: 'Pph' // 每小时产出件数
				},
				state_3010_len: '-',
				state_3020_len: '-',
				state_3030_len: '-',
				state_3040_len: '-',
				WaitingNum: 0,
				RunningNum: 0,
				SuspendNum: 0,
			};
		},
		computed: {
			displayList() {
				const len = this.WorkOrderList.length;
				const pageSize = 14;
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
			this._pollAlarm = createBoardPoll(() => this.$store.state.AlarmTime, {
				onSuccess: () => this.touchDataUpdatedAt()
			})
		},
		mounted() {
			// 使用严谨的渲染顺序：先恢复比例1:1加载图表，再进行自适应拉伸
			this.$nextTick(() => {
				this.reRenderScaleAndCharts();
			});

			// 监听屏幕尺寸变化
			uni.onWindowResize(this.reRenderScaleAndCharts);
			uni.$on("changeSkin", e => {
				this.currentSkin = e
				this.updateSkin()
				if (this.WorkOrderList && this.WorkOrderList.length) {
					this.WorkOrderList.forEach(item => {
						this.enrichWorkOrder(item)
					})
				}
			})
		},
		beforeUnmount() {
			this.stopRolling();
			uni.$off('changeSkin')
		},
		beforeDestroy() {
			this.stopRolling();
			uni.offWindowResize(this.reRenderScaleAndCharts);
			Object.values(this.charts).forEach(chart => chart && chart.dispose());
		},
		methods: {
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
				this.initOeeChart()
				this.charts.AttainmentRate.setOption({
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
				this.charts.Ope.setOption({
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
				this.charts.QualityRate.setOption({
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
				// this.initStateChart()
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
			// 【调整】压缩图表留白，把 bottom 和 left 压紧
			getCommonGrid() {
				return {
					top: '12%',
					left: '2%',
					right: '4%',
					bottom: '8%',
					containLabel: true
				};
			},
			initAllCharts() {
				this.ensureServerToday().then(() => {
					this.initOeeChart();
					this.initAndonChart();
					this.getArea()
					let end = this.todayStr
					let start = moment(end).add(-6, 'days').format("YYYY-MM-DD")
					let dateArr = this.$getDaysBetween(start, end)
					let arrX = []
					dateArr.forEach(item => {
						arrX.push(moment(item).format("MM/DD"))
					})
					this.initOutputChart(arrX, []);
				})
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

			startRolling() {
				const pageSize = 14;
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

				if (timerOee) {
					clearTimeout(timerOee)
				}
				if (timerOutPut) {
					clearTimeout(timerOutPut)
				}
				if (this._pollDaily) this._pollDaily.stop()
				if (this._pollPeriod) this._pollPeriod.stop()
				if (this._pollDevice) this._pollDevice.stop()
				if (this._pollWorkOrder) this._pollWorkOrder.stop()
				if (this._pollAlarm) this._pollAlarm.stop()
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
							return
						} else {
							this.AreaId = list.map(a => {
								return a.AreaId
							})
							this.getAreaDailyKpi()
							this.getAreaPeriodKpi()
							// this.getDevices()
							this.getWorkOrders(1)
							this.refreshDefectTop5()
						}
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
			avgNums(arr) {
				const vals = (arr || []).filter(v => v !== null && v !== undefined)
				if (!vals.length) {
					return 0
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
			// 当天值 + 本月平均；箭头=今日 vs 本月平均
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
			updateGauge(chartKey, value) {
				const v = Math.max(0, Math.min(100, Number(value) || 0))
				if (!this.charts[chartKey]) {
					return
				}
				this.charts[chartKey].setOption({
					series: [{
						data: [{
							value: parseFloat(v.toFixed(2))
						}]
					}]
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
				const done = (ok) => this._pollDaily.finish(ok, () => this.getAreaDailyKpi())
				const map = this.kpiCodeMap || {}

				this.ensureServerToday().then(() => {
					if (this.useKpiMockData) {
						this.applyKpiTrend('Ope', 96.5, 95.8, 0.7)
						this.applyKpiTrend('ProdAchvRate', 95.6, 94.2, 1.5)
						this.applyKpiTrend('Ppr', 98.2, 97.5, 0.7)
						this.applyKpiTrend('Upph', 85, 80, 6.3)
						this.applyKpiTrend('Pph', 120, 110, 9.1)
						this.updateGauge('achievement', this.KpiObj.Ope)
						this.updateGauge('total', this.KpiObj.ProdAchvRate)
						this.updateGauge('chartOee', this.KpiObj.Ppr)
						done(true)
						return
					}

					return Promise.all([
						this.loadLeftKpi('Ope', map.Ope, areaIds, true, false),
						this.loadLeftKpi('ProdAchvRate', map.ProdAchvRate, areaIds, true, false),
						this.loadLeftKpi('Ppr', map.Ppr, areaIds, true, false),
						this.loadLeftKpi('Upph', map.Upph, areaIds, false, false),
						this.loadLeftKpi('Pph', map.Pph, areaIds, false, false)
					]).then(() => {
						this.updateGauge('achievement', this.KpiObj.Ope)
						this.updateGauge('total', this.KpiObj.ProdAchvRate)
						this.updateGauge('chartOee', this.KpiObj.Ppr)
						done(true)
					})
				}).catch(() => {
					done(false)
				})
			},
			loadTrendByCode(code, areaIds, start, end, isPercent = true) {
				const days = this.$getDaysBetween(start, end)
				if (!code) {
					return Promise.resolve(days.map(() => 0))
				}
				const reqs = areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: 40, // Day
					SpaceGranularity: 20, // Area
					DimArea: areaId,
					BeginDate: start + ' 00:00:00',
					EndDate: end + ' 23:59:59'
				}))
				return Promise.all(reqs).then(lists => {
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
			//近7日-曲线图
			getAreaPeriodKpi() {
				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : (this.AreaId ? [this.AreaId] : [])
				if (!areaIds.length) {
					return
				}
				if (!this._pollPeriod || !this._pollPeriod.begin()) {
					return
				}
				const map = this.kpiCodeMap || {}
				const done = (ok) => this._pollPeriod.finish(ok, () => this.getAreaPeriodKpi())

				this.ensureServerToday().then(() => {
					const end = this.todayStr
					const start = this.$moment(end).add(-6, 'days').format('YYYY-MM-DD')
					const dataX1 = this.$getDaysBetween(start, end).map(d => this.$moment(d).format('MM/DD'))

					return Promise.all([
						this.loadTrendByCode(map.Ope, areaIds, start, end, true),
						this.loadTrendByCode(map.ProdAchvRate, areaIds, start, end, true),
						this.loadTrendByCode(map.Ppr, areaIds, start, end, true)
					]).then(([yOpe, yAchv, yPpr]) => {
						this.getOutputData(dataX1, yOpe)
						this.getTimeOeeData(dataX1, yAchv)
						this.getPerformanceOeeData(dataX1, yPpr)
						done(true)
					})
				}).catch(() => {
					done(false)
				})
			},

			//生产综合效率趋势
			getOutputData(arrX, arrY) {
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
				this.charts.AttainmentRate.setOption({
					animation: false,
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
				}, {
					lazyUpdate: true
				});
			},
			//生产达成率趋势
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
				this.charts.Ope.setOption({
					animation: false,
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
				}, {
					lazyUpdate: true
				});
			},

			initOutputChart(dataX, dataY) {
				let dataY1 = [0, 0, 0, 0, 0, 0, 0]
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
							formatter: '{value}%',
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
				//达成率    
				const chartNodeOutput = this.getChartRef('AttainmentRateChart');
				if (!chartNodeOutput || !chartNodeOutput.init) return;
				let option0 = JSON.parse(JSON.stringify(option))
				option0.yAxis.max = 100
				option0.yAxis.axisLabel.formatter = '{value}%'
				option0.series[1].label.formatter= (params=>{
					if (params.value > 0) {
						return parseFloat(Number(params.value).toFixed(2))
						// return doc.$safeFormatNumber(params.value, 0)
					} else {
						return ''
					}
				})
				option0.series[1].itemStyle.color = (params => {
					let val = params.value;
					// 根据数值大小返回不同颜色
					if (val >= 92) {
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
				option0.series[2].itemStyle.color = (params => {
					let val = params.value;
					// 根据数值大小返回不同颜色
					if (val >= 92) {
						return "#00d400"
					} else if (val >= 85) {
						return '#f9ea11'
					} else {
						return '#ff4c05'
					}
				})
				if (this.charts.AttainmentRate) {
					this.charts.AttainmentRate.setOption(option0, {
						lazyUpdate: true
					})
				} else {
					chartNodeOutput.init(echarts, chart => {
						chart.setOption(option0);
						this.charts.AttainmentRate = chart;
					});
				}
				//生产达成率趋势
				const chartNodeTimeOee = this.getChartRef('OpeChart');
				if (!chartNodeTimeOee || !chartNodeTimeOee.init) return;
				let option1 = JSON.parse(JSON.stringify(option))
				option1.yAxis.max = 100
				option1.yAxis.axisLabel.formatter = '{value}%'
				option1.series[1].label.formatter= (params=>{
					if (params.value > 0) {
						return parseFloat(Number(params.value).toFixed(2))
						// return doc.$safeFormatNumber(params.value, 0)
					} else {
						return ''
					}
				})
				option1.series[1].itemStyle.color = (params => {
					let val = params.value;
					// 根据数值大小返回不同颜色
					if (val >= 85) {
						return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
								offset: 0,
								color: '#00d400'
							},
							{
								offset: 1,
								color: '#00ad00'
							} // 底部颜色（
						])
					} else if (val >= 60) {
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
					if (val >= 85) {
						return "#00d400"
					} else if (val >= 60) {
						return '#f9ea11'
					} else {
						return '#ff4c05'
					}
				})
				if (this.charts.Ope) {
					this.charts.Ope.setOption(option1, {
						lazyUpdate: true
					})
				} else {
					chartNodeTimeOee.init(echarts, chart => {
						chart.setOption(option1);
						this.charts.Ope = chart;
					});
				}
				//过程合格率趋势
				const chartNodePerformance = this.getChartRef('QualityRateChart');
				if (!chartNodePerformance || !chartNodePerformance.init) return;
				let option2 = JSON.parse(JSON.stringify(option))
				option2.yAxis.max = 100
				option2.yAxis.axisLabel.formatter = '{value}%'
				option2.series[1].label.formatter= (params=>{
					if (params.value > 0) {
						return parseFloat(Number(params.value).toFixed(2))
						// return doc.$safeFormatNumber(params.value, 0)
					} else {
						return ''
					}
				})
				option2.series[1].itemStyle.color = (params => {
					let val = params.value;
					// 根据数值大小返回不同颜色
					if (val >= 99) {
						return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
								offset: 0,
								color: '#00d400'
							},
							{
								offset: 1,
								color: '#00ad00'
							} // 底部颜色（
						])
					} else if (val >= 95) {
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
					if (val >= 99) {
						return "#00d400"
					} else if (val >= 95) {
						return '#f9ea11'
					} else {
						return '#ff4c05'
					}
				})
				if (this.charts.QualityRate) {
					this.charts.QualityRate.setOption(option2, {
						lazyUpdate: true
					})
				} else {
					chartNodePerformance.init(echarts, chart => {
						chart.setOption(option2);
						this.charts.QualityRate = chart;
					});
				}
			},
			//过程合格率趋势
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
				this.charts.QualityRate.setOption({
					animation: false,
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
				}, {
					lazyUpdate: true
				});
			},
			//设备运行概览
			getDevices() {
				if (!this.AreaId || (Array.isArray(this.AreaId) && this.AreaId.length == 0)) {
					return
				}
				if (!this._pollDevice || !this._pollDevice.begin()) {
					return
				}
				const done = (ok) => this._pollDevice.finish(ok, () => this.getDevices())
				let num = 0
				let num_3010 = 0
				let num_3020 = 0
				let num_3030 = 0
				let num_3040 = 0
				this.AreaId.forEach(item => {
					let url = "/Api/FactoryModel/GetWCSummaryByAreaId?areaId=" + item
					this.$http.post(url).then(res1 => {

						if (this.$isApiSuccess(res1)) {
							let result1 = this.$getApiData(res1)
							// 3010 待机;3020 生产; 3030 故障; 3040 离线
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
							done(true)
							this.state_3040_len = num_3040
							this.state_3010_len = num_3010
							this.state_3020_len = num_3020
							this.state_3030_len = num_3030
						} else {
							num = num + 1
						}
					}).catch(() => {
						if (num == this.AreaId.length - 1) {
							done(false)
						} else {
							num = num + 1
						}
					})
				})
			},
			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
			},
			getAlarmData() {
				if (!this.charts.alarm) {
					return
				}
				if (!this._pollAlarm || !this._pollAlarm.begin()) {
					return
				}
				const done = (ok) => this._pollAlarm.finish(ok, () => this.getAlarmData())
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

				this.charts.alarm.setOption({
					animation: false,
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
				}, {
					lazyUpdate: true
				});
				done(true)
				// 	}
				// })
			},

			initOeeChart() {
				let options = {

					animation: false,
					series: [{
						name: "",
						type: "gauge",
						startAngle: 180,
						endAngle: 0,
						min: 0,
						max: 100,
						radius: "130%",
						center: ["50%", "65%"],
						axisTick: {
							show: false, //刻度线
							distance: 0,
							lineStyle: {
								width: 1,
							},
							length: 8,
							lineStyle: {
								color: this.$store.state.getLineColor, // 颜色
								width: 1 // 宽度
							}
						},
						axisLabel: {
							show: true,
							color: this.$store.state.getTextColor,
							distance: -6,
							textStyle: {
								fontSize: 13
							},
							formatter: function(v) {
								switch (v + "") {
									case "0":
										return "0";
									case "20":
										return "20";
									case "40":
										return "40";
									case "60":
										return "60";
									case "80":
										return "80";
									case "100":
										return "100";

								}
							}
						},
						axisLine: {
							show: true,
							lineStyle: {
								width: 7,
								shadowBlur: 0,
								color: [
									[0.33, "#ff4b54"],
									[0.66, "#ffd23e"],
									[1, "#07a16e"],
								],
							},
						},
						splitLine: {
							show: false,

						},
						pointer: {
							width: 2,
							itemStyle: {
								color: '#ff4b54' // 十六进制
							}
						},
						itemStyle: {
							normal: {
								shadowBlur: 1,
							},
						},
						detail: {
							formatter: "{value}%",
							offsetCenter: [0, "30%"],
							textStyle: {
								color: '',
								fontSize: 20,
								fontWeight: 'bold',
							},
						},
						data: [{
							value: 60,
							name: ""
						}],
					}]
				}
				//生产综合效率(Ope)：<60 红，60~85 黄，>=85 绿
				const chartNodeAchievement = this.getChartRef('achievementState');
				if (!chartNodeAchievement || !chartNodeAchievement.init) return;
				let optionsAchievement = JSON.parse(JSON.stringify(options))
				optionsAchievement.series[0].axisLine.lineStyle.color = [
					[0.60, "#ff4b54"],
					[0.85, "#e6be38"],
					[1, "#07a16e"],
				]

				optionsAchievement.series[0].data[0].value = 0 //值
				// optionsAchievement.series[0].detail.textStyle.color = '#ff4b54' //字颜色
				optionsAchievement.series[0].axisLabel.formatter = function(v) {
					switch (v + "") {
						case "0":
							return "0";
						case "20":
							return "20";
						case "40":
							return "40";
						case "60":
							return "60";
						case "80":
							return "80";
						case "100":
							return "100";
					}
				}
				if (this.charts.achievement) {
					this.charts.achievement.setOption(optionsAchievement)
				} else {
					chartNodeAchievement.init(echarts, chart => {
						chart.setOption(optionsAchievement)
						this.charts.achievement = chart;
					})

				}
				//生产达成率(ProdAchvRate)：<85 红，85~92 黄，>=92 绿
				const chartNodeTotal = this.getChartRef('totalState');
				if (!chartNodeTotal || !chartNodeTotal.init) return;
				let optionsTotal = JSON.parse(JSON.stringify(options))
				optionsTotal.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.92, "#e6be38"],
					[1, "#07a16e"],
				]
				optionsTotal.series[0].data[0].value = 0 //值
				// optionsTotal.series[0].detail.textStyle.color = '#07a16e' //字颜色
				optionsTotal.series[0].axisLabel.formatter = function(v) {
					switch (v + "") {
						case "0":
							return "0";
						case "20":
							return "20";
						case "40":
							return "40";
						case "60":
							return "60";
						case "80":
							return "80";
						case "100":
							return "100";
					}
				}
				if (this.charts.total) {
					this.charts.total.setOption(optionsTotal)

				} else {
					chartNodeTotal.init(echarts, chart => {
						chart.setOption(optionsTotal)
						this.charts.total = chart;
					})

				}
				//过程合格率(Ppr)：<85 红，85~92 黄，>=92 绿
				const chartNode = this.getChartRef('goodState');
				if (!chartNode || !chartNode.init) return;
				let optionsGoodState = JSON.parse(JSON.stringify(options))
				optionsGoodState.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.92, "#e6be38"],
					[1, "#07a16e"],
				]
				optionsGoodState.series[0].data[0].value = 0 //值
				// optionsGoodState.series[0].detail.textStyle.color = '#07a16e' //字颜色
				optionsGoodState.series[0].axisLabel.formatter = function(v) {
					switch (v + "") {
						case "0":
							return "0";
						case "20":
							return "20";
						case "40":
							return "40";
						case "60":
							return "60";
						case "80":
							return "80";
						case "100":
							return "100";
					}
				}
				if (this.charts.chartOee) {
					this.charts.chartOee.setOption(optionsGoodState)

				} else {
					chartNode.init(echarts, chart => {
						chart.setOption(optionsGoodState)
						this.charts.chartOee = chart;
					})

				}
			},
			initStateChart() {
				return
				const chartNode = this.getChartRef('achievementState');
				if (!chartNode || !chartNode.init) return;
				let statelist = [{
					name: "待机",
					value: "9"
				}, {
					name: "生产",
					value: "50"
				}, {
					name: "故障",
					value: "30"
				}, {
					name: "离线",
					value: "9"
				}, {
					name: "",
					value: "0"
				}]

				let sum = 0;
				statelist.map((item, index) => {
					sum += parseInt(item.value)
				})
				let colors = ['#388dff', '#10b981', '#ef4444', '#9aa7ba',
					'rgba(0,0,0,0)'
				] //3010 待机;3020 生产; 3030 故障; 3040 离线
				statelist[statelist.length - 1].value = sum
				let options = {
					animation: false,
					color: colors,
					series: [{
						name: "",
						type: "pie",
						hoverAnimation: false,
						startAngle: -180,
						radius: ["90%", "130%"],
						center: ["50%", "65%"],
						label: {
							color: this.$store.state.getTextColor,
							fontSize: 11,
							// formatter: '{b}：{c}'
							formatter: function(data) {
								if (data.value == sum) {
									return ''
								} else {
									return data.name + "：" + data.value
								}
							}
						},
						labelLine: {
							show: true,
							length: 8,
							length2: 12,
							lineStyle: {
								// color: this.$store.state.getLineColor
							}
						},
						data: statelist,

					}, ],
				}
				if (this.charts.stateOee) {
					this.charts.stateOee.setOption(options)
					return
				}
				chartNode.init(echarts, chart => {
					chart.setOption(options)
					this.charts.stateOee = chart;
				})
			},
			initAndonChart() {
				const chartNode = this.getChartRef('andonChart');
				if (!chartNode || !chartNode.init) return;
				chartNode.init(echarts, chart => {
					chart.setOption({
						grid: {
							top: '5%',
							left: '3%',
							right: '4%',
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
							data: [],
							axisLine: {
								show: false
							},
							axisTick: {
								show: false
							},
							axisLabel: {
								fontSize: this.$store.state.yAxisLabelSize,
								color: this.$store.state.getTextColor
							}
						},
						series: [{
							type: 'bar',
							data: [],
							barWidth: '25%',
							barGap: '-100%',
							itemStyle: {
								color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
									.$store.state.barBackLight,
								borderRadius: [1, 1, 1, 1]
							},
							label: {
								show: false,
							}
						}, {
							type: 'bar',
							data: [],
							barWidth: '25%',
							itemStyle: {
								color: '#38B6EE',
								borderRadius: [1, 1, 1, 1]
							},
							label: {
								show: true,
								position: ['100%', -15],
								offset: [-20, 0],
								color: this.$store.state.getTextColor,
								formatter: '{c}'
							}
						}]
					});
					this.charts.andon = chart;
					this.refreshDefectTop5()
				});
			},
			refreshDefectTop5() {
				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : (this.AreaId ? [this.AreaId] : [])
				if (!areaIds.length) {
					return
				}
				if (!this.charts.andon) {
					return
				}
				if (!this._pollAlarm || !this._pollAlarm.begin()) {
					return
				}
				const done = (ok) => this._pollAlarm.finish(ok, () => this.refreshDefectTop5())
				this.ensureServerToday().then(() => {
					const end = this.todayStr
					const start = this.$moment(end).add(-6, 'days').format('YYYY-MM-DD')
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
						}, {
							FieldName: 'AreaId',
							FieldValues: areaIds,
							Operator: 'or'
						}]
					}
					return this.$http.post('/api/QualityMgmt/GetInspOrderDefectDetails', JSON.stringify(
						sortFilter)).then(res => {
						done(true)
						if (!this.$isApiSuccess(res)) {
							this.renderDefectTopChart([])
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
							const name = item.DefectName || item.DefectCode || String(item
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
						const list = Array.from(map.values()).sort((a, b) => b.num - a.num).slice(0, 5)
						this.renderDefectTopChart(list)
					})
				}).catch(() => {
					done(false)
					this.renderDefectTopChart([])
				})
			},
			renderDefectTopChart(data0) {
				this.defectTopHasData = !!(data0 && data0.length)
				if (!this.charts.andon) {
					return
				}
				const list = (data0 || []).slice().reverse()
				const names = list.map(a => a.name)
				const vals = list.map(a => a.num)
				const maxY = vals.length ? Math.max.apply(null, vals) : 0
				const bg = vals.map(() => maxY || 1)
				const color1 = new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
						offset: 0,
						color: '#73E5F8'
					},
					{
						offset: 1,
						color: '#38B6EE'
					}
				])
				const color2 = new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
						offset: 0,
						color: '#57E17C'
					},
					{
						offset: 1,
						color: '#16DA70'
					}
				])
				const color3 = new echarts.graphic.LinearGradient(0, 0, 1, 0, [{
						offset: 0,
						color: '#FFA0A0'
					},
					{
						offset: 1,
						color: '#FF66BA'
					}
				])
				const colorList = [color1, color1, color1, color2, color3]
				this.charts.andon.setOption({
					animation: false,
					yAxis: {
						data: names,
						axisLabel: {
							fontSize: this.$store.state.yAxisLabelSize,
							color: this.$store.state.getTextColor
						}
					},
					series: [{
						data: bg,
						itemStyle: {
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this
								.$store.state.barBackLight,
							borderRadius: [1, 1, 1, 1]
						}
					}, {
						data: vals,
						itemStyle: {
							color: function(params) {
								return colorList[params.dataIndex] || color1
							},
							borderRadius: [1, 1, 1, 1]
						},
						label: {
							show: this.defectTopHasData,
							position: ['100%', -15],
							offset: [-20, 0],
							color: this.$store.state.getTextColor,
							formatter: '{c}'
						}
					}]
				}, {
					lazyUpdate: true
				})
				this.$nextTick(() => {
					this.charts.andon && this.charts.andon.resize()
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

				const estEnd = item.EstCompleteAt
				const isEstOverdue = !!(estEnd && this.serverNow && this.$moment(this.serverNow).isAfter(this.$moment(estEnd)))
				this.$set(item, 'isEstOverdue', isEstOverdue)

				const actualUph = item.Uph != null && item.Uph !== '' ? item.Uph : item.ActualUph
				const theoryUph = item.StdUph != null && item.StdUph !== '' ? item.StdUph : item.TheoryUph
				const hasPerf = actualUph !== undefined && actualUph !== null && actualUph !== '' &&
					theoryUph !== undefined && theoryUph !== null && theoryUph !== ''
				this.$set(item, 'perfText', hasPerf ? (this.$safeFormatNumber(actualUph, 0) + ' / ' + this
					.$safeFormatNumber(theoryUph, 0)) : '- / -')
				this.$set(item, 'perfLevel', hasPerf ? this.getRatioLevel(Number(actualUph), Number(theoryUph)) :
					'cell-tag-gray')

				const goodQty = Number(item.GoodQty != null ? item.GoodQty : (item.CpltQty || 0))
				const reportQty = Number(item.OutputQty != null ? item.OutputQty : (goodQty + Number(item
					.CpltBadQty || 0)))
				const planQty = Number(item.Qty || 0)
				this.$set(item, 'ReportQty', reportQty)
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
				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : [this.AreaId]
				const sortFilter = {
					FilterConditions: [{
						FieldName: 'WorkOrderStatus',
						FieldValues: [200, 210, 220],
						Operator: 'Or'
					}]
				}
				if (!this._pollWorkOrder || !this._pollWorkOrder.begin()) {
					return
				}
				const done = (ok) => this._pollWorkOrder.finish(ok, () => this.getWorkOrders())
				this.ensureServerToday().then(() => {
					return this.$http
						.post('/api/DataViz/GetAreaWorkOrderOverview?areaIds=' + areaIds.join(','), JSON
							.stringify(sortFilter))
						.then(res => {
							done(true)
							if (!this.$isApiSuccess(res)) {
								return
							}
							let result = this.$getApiData(res).Collection || []
							result.forEach(item => {
								this.enrichWorkOrder(item)
							})
							this.WorkOrderList = result
							this.WaitingNum = result.filter(a => a.WorkOrderStatus == 200).length
							this.RunningNum = result.filter(a => a.WorkOrderStatus == 210).length
							this.SuspendNum = result.filter(a => a.WorkOrderStatus == 220).length
							if (n == 1) {
								this.startRolling();
							}
						})
				}).catch(() => {
					done(false)
				})
			},

		}
	};
</script>
<style lang="less">
	@import '@/common/css/skin.less';

	// 深色模式
	.screen-wrapper-1 {
		.operation-list-item {
			background-color: #47476b;
		}

		.cell-tag-green {
			background: #2f6b1f;
			color: #d7ffc8;
		}

		.cell-tag-yellow {
			background: #8a6a10;
			color: #ffe9a0;
		}

		.cell-tag-red {
			background: #8b2a2a;
			color: #ffc9c9;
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

	.screen-wrapper-2 {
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

		.roll-countdown {
			opacity: 0.75;
		}
	}
</style>
<style>
	.kpi-card {
		border: none;
		padding: 11px 15px;
		background-color: #262639;
		border-radius: 10px;
		margin-bottom: 12px;
	}

	.kpi-title {
		position: absolute !important;
		top: 18px;
	}

	.kpi-value {

		height: 100%;
		margin-top: 30px;
	}

	.table-body {
		font-weight: normal;
	}

	.device-card {
		border: 1px solid #d3d3d3;
		box-sizing: border-box;
		width: calc(20% - 12px);
		margin-right: 6px;
		margin-left: 6px;
		margin-bottom: 13px;
		padding: 8px 20px;
		border-radius: 10px;
	}

	.screen-wrapper-1 .device-card {
		border: 1px solid #333;
	}

	.screen-wrapper-2 .device-card {
		border-top: 1px solid #d3d3d3;
	}

	.screen-wrapper-2 .device-card:after,
	.screen-wrapper-1 .device-card:after {
		display: none;
	}

	.screen-wrapper-2 .device-card:before,
	.screen-wrapper-1 .device-card:before {
		position: absolute;
		content: '';
		width: 6px;
		left: 0;
		top: 0;
		bottom: 0;
		height: 100%;
		background: #262639;
	}

	.device-card[state='3010']:before {
		background: #388dff;
	}

	.device-card[state='3020']:before {
		background: #10b981;
	}

	.device-card[state='3030']:before {
		background: #ef4444;
	}

	.device-card[state='3040']:before {
		background: #9aa7ba;
	}

	.device-img-placeholder1 {
		position: relative;
		width: 145px;
		height: 50px;
		margin: auto;
		margin-top: 10px;
	}

	.device-bottom {
		margin-top: 10px;
	}

	.detail-item-text1 {
		margin-bottom: 10px;
	}

	.detail-item-text1,
	.detail-item-text2 {
		font-size: 14px;
		text-align: center;
	}

	.footer-devices .kpi-card {
		overflow: hidden;
		min-height: 0;
	}

	.footer-devices .kpi-value {
		display: flex;
		flex-direction: column;
		min-height: 0;
		overflow: hidden;
	}

	.table-out {
		flex: 1;
		height: 100%;
		min-height: 0;
		padding: 4px 0 0 0;
		overflow: hidden;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		-webkit-text-size-adjust: 100%;
		text-size-adjust: 100%;

		.table-head {
			height: 48px;
			font-size: 22px;
			flex-shrink: 0;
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

	.table-body {
		flex: 1;
		min-height: 0;
		height: auto;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.chart-content {
		margin-top: 40px;
		padding: 0;
	}

	.screen-wrapper-1 .left-panel {
		background: inherit;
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

	.status-text {
		font-size: 22px;
		font-weight: 600;
	}

	.monitor-title {
		display: flex;
		align-items: center;
		left: 15px;
		right: 15px;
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

	.cell-tag {
		display: inline-block;
		min-width: 72px;
		padding: 0 8px;
		border-radius: 4px;
		line-height: 24px;
		max-height: 24px;
		font-size: 18px;
		box-sizing: border-box;
		overflow: hidden;
		vertical-align: middle;
	}

	.cell-tag-date {
		font-size: inherit;
	}

	.cell-tag-metric {
		min-width: 125px;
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
		height: 24px;
		display: flex;
		align-items: center;
	}

	.yield-bar-bg {
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		transform: translateY(-50%);
		height: 24px;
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
	}

	.yield-bar-fill.cell-tag-green {
		background: #75bd42;
	}

	.yield-bar-fill.cell-tag-yellow {
		background: #f59e0b;
	}

	.yield-bar-fill.cell-tag-red {
		background: #ef4444;
	}

	.yield-bar-fill.cell-tag-gray {
		background: #9ca3af;
	}

	.yield-bar-text {
		position: relative;
		z-index: 1;
		width: 100%;
		text-align: center;
		font-size: 18px;
		line-height: 24px;
		color: #111;
		pointer-events: none;
	}

	.table-col-left {
		justify-content: flex-start;
		text-align: left;
		padding-left: 6px;
		box-sizing: border-box;
	}

	.table-col-right {
		justify-content: flex-end;
		text-align: right;
		padding-right: 10px;
		box-sizing: border-box;
	}

	>>>.uni-progress {
		width: 100%;
		padding-right: 5px;
	}

	>>>.uni-progress-info {
		font-size: 14px;
	}

	>>>.uni-progress-bar {
		background-color: #fff;
	}

	>>>.uni-progress[state="green"] .uni-progress-inner-bar {
		background-color: #55d955 !important;
	}

	>>>.uni-progress-bar {
		height: 10px !important;
		border-radius: 5px;
	}

	>>>.uni-progress-inner-bar {
		border-radius: 5px;
		background-image: repeating-linear-gradient(45deg,
				transparent,
				transparent 5px,
				rgba(0, 0, 0, 0.1) 5px,
				rgba(0, 0, 0, 0.1) 10px);
	}

	.operation-list-container {
		position: relative;
		height: 400px;
		padding-top: 10px;
		box-sizing: border-box;
	}

	.operation-list-item {
		padding: 10px 4px;
		font-size: 14px;
		margin-bottom: 8px;
		font-weight: normal;
		background-color: #e1e4ef;
	}

	.operation-list-time {
		margin-bottom: 3px;
	}

	.operation-list-name {
		display: inline-block;
		width: 80px;
		text-align: right;
	}

	.operation-list-value {
		font-weight: bold;
	}

	.action-green,
	.action-orange,
	.action-gray {
		padding: 1px 2px;
	}

	.state-block-container {
		position: absolute;
		right: 17px;
		top: 6px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 4px;
	}

	.state-block-item {
		padding: 4px 0;
		width: 72px;
		color: #fff;
		font-size: 14px;
		font-weight: normal;
		text-align: center;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		margin: 0 2px;
	}

	.state-block-num {
		width: 100%;
		font-size: 18px;
		line-height: 18px;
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

	.table-row {
		padding: 0;
	}

	.dashboard-container-subtitle .table-row {
		padding: 0;
	}
</style>