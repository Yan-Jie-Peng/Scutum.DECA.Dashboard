<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board boardName="plan" :data-updated-at="dataUpdatedAt"></header-board>
			<view class="main-content" style="flex: 0.4;">
				<view class='chart-icon' style="left: -75%;">
					<image :src="chartIcon" style="width:100%;height:4px;"></image>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0; ">
					<view class="kpi-title">今日在制工单数</view>
					<view :class="['kpi-value' ]"
						style="height: auto;text-align: center;font-size: 75px;">
						{{$safeFormatNumber(todayNum1,0) }}
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0;">
					<view class="kpi-title">已完工单数</view>
					<view :class="['kpi-value' ]"
						style="height: auto;text-align: center;font-size: 75px;">
						{{$safeFormatNumber(todayNum2,0)}}
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0;">
					<view class="kpi-title">未完工单数</view>
					<view :class="['kpi-value' ]"
						style="height: auto;text-align: center;font-size: 75px;">
						{{$safeFormatNumber(todayNum3,0)}}
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0;">
					<view class="kpi-title">计划达成率</view>
					<view class="chart-content" style="padding: 0;">
						<l-echart ref="timeState"></l-echart>
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin:0 15px 0 15px;">
					<view class="kpi-title">准时交货率</view>
					<view class="chart-content" style="padding: 0;">
						<l-echart ref="performanceState"></l-echart>
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin:0 15px 0 0px;">
					<view class="kpi-title">进料检验合格率</view>
					<view class="chart-content" style="padding: 0;">
						<l-echart ref="ZtOee"></l-echart>
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0;">
					<view class="kpi-title">出货检验合格率</view>
					<view class="chart-content" style="padding: 0;">
						<l-echart ref="chartOee"></l-echart>
					</view>
				</view>
			</view>

			<view class="footer-devices footer-devices-monitor" style="margin-top: 0; flex: none;">
				<!-- 	<view class="device-card" v-for="(device, index) in displayList" :key="index"
					style="padding-top: 54px;">
					
				</view>
				<view class='loading-text' v-show='displayList.length==0&&loadingDevice'>加载中...</view> -->
				<view class="kpi-card monitor-card" style="justify-content: flex-start;margin-bottom: 0px;position: relative;">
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
					<view class="table-out" style="padding-top: 0; overflow: hidden;">
						<view class='table-head'>
							<view class='table-col' style="flex:0.5">序号</view>
							<view class='table-col' style="flex:1.5">ERP工单号</view>
							<view class='table-col' style="flex:1.7">产品</view>
							<view class='table-col' style="flex:0.8">状态</view>
							<view class='table-col' style="flex:0.9">部门</view>
							<view class='table-col' style="flex:1">生产中心</view>
							<view class='table-col' style="flex:1.2">预计开始</view>
							<view class='table-col' style="flex:1.2">预计结束</view>
							<view class='table-col' style="flex:1">耗时(H)</view>
							<view class='table-col' style="flex:1">UPH</view>
							<view class='table-col' style="flex:2.2">良品数 / 报工数 / 总产量</view>
							<view class='table-col' style="flex:1">达成率</view>
						</view>
						<view class="table-body" v-show="displayList.length>0">
							<view class="table-row" v-for="item,index in displayList" :key="index">
								<view class="table-col" style="flex:0.5">{{ (startIndex + index) % WorkOrderList.length + 1 }}</view>
								<view class="table-col" style="flex:1.5">{{item.MfgOrderNo}}</view>
								<view class="table-col table-col-left" style="flex:1.7;display: block;">{{item.ProductCode}}</view>
								<view class="table-col" style="flex:0.8">
									<text class="status-text" :style="{color: item.statusColor}">{{item.statusName}}</text>
								</view>
								<view class="table-col table-col-left" style="flex:0.9;display: block;">{{item.DeptName}}</view>
								<view class="table-col table-col-left" style="flex:1;display: block;">{{item.WorkCenterName }}</view>
								<view class="table-col datetime-col" style="flex:1.2">
									<template v-if="item.PlanStartAt">
										<view>{{ $moment(item.PlanStartAt).format("MM-DD") }} {{ $moment(item.PlanStartAt).format("HH:mm") }}</view>
									</template>
									<template v-else>-</template>
								</view>
								<view class="table-col datetime-col" style="flex:1.2">
									<template v-if="item.PlanEndAt">
										<view>{{ $moment(item.PlanEndAt).format("MM-DD") }} {{ $moment(item.PlanEndAt).format("HH:mm") }}</view>
									</template>
									<template v-else>-</template>
								</view>
								<view class="table-col" style="flex:1">{{getDuration(item)}}</view>
								<view class="table-col" style="flex:1">{{ $safeFormatNumber(item.Uph,0)}}</view>
								<view class="table-col yield-col" style="flex:2.2;">
									<view class="yield-bar-wrap">
										<view class="yield-bar-bg">
											<view class="yield-bar-fill" :class="item.qualityLevel"
												:style="{width: (item.qtyPercent || 0) + '%'}"></view>
										</view>
										<text class="yield-bar-text">{{ item.yieldText }}</text>
									</view>
								</view>
								<view class="table-col yield-col" style="flex:1;">
									<view class="yield-bar-wrap">
										<view class="yield-bar-bg">
											<view class="yield-bar-fill" :class="item.attainLevel"
												:style="{width: (item.Percent || 0) + '%'}"></view>
										</view>
										<text class="yield-bar-text">{{ (item.Percent || 0) + '%' }}</text>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>

			</view>
			<view class="footer-devices" style="flex:1;margin-top:10px;min-height:0;">
				<view class="chart-row">
					<view class="chart-box" style="margin-left: 0;">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i> 计划达成率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="planAchvChart"></l-echart>
						</view>
					</view>

					<view class="chart-box">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>准时交货率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="onTimeChart"></l-echart>
						</view>
					</view>

					<view class="chart-box">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>进料检验合格率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="iqclprChart"></l-echart>
						</view>
					</view>

					<view class="chart-box" style="margin-right: 0;">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>出货检验合格率</text>
						</view>
						<view class="chart-content">
							<l-echart ref="oqclprChart"></l-echart>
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
	let timerOutPut;
	let timerAlarm;
	let durationTime0 = 5000;
	import moment from "@/common/js/moment.js"
	import {
		createBoardPoll
	} from '@/common/js/boardPoll.js'
	let backLine = require("@/common/images/icon9.png")
	let chartIcon = require("@/common/images/icon7.png")
	let green0Icon = require("@/common/images/green0.png")
	let red0Icon = require("@/common/images/red0.png")
	import * as echarts from 'echarts';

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
				WorkOrderList: [],
				WaitingNum: 0,
				RunningNum: 0,
				SuspendNum: 0,
				dataUpdatedAt: '',
				todayStr: '',
				serverNow: '',
				currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2, //1 深色 ；2 浅色
				showSubtitle: false,
				todayNum1: 0,
				todayNum2: 0,
				todayNum3: 0,
				todayNum4: 0,
				AreaList: [],
				AreaId: [],
				KpiObj: {},
				useKpiMockData: false,
				kpiCodeMap: {
					PlanAchvRate: 'PlanAchvRate', // 计划达成率
					OnTimeDeliveryRate: 'OnTimeDeliveryRate', // 准时交货率
					Iqclpr: 'Iqclpr', // 进料检验合格率
					Oqclpr: 'Oqclpr' // 出货检验合格率
				}
			};
		},
		created() {
			this._pollDaily = createBoardPoll(() => this.$store.state.dailyTime, {
				onSuccess: () => this.touchDataUpdatedAt()
			})
			this._pollPeriod = createBoardPoll(() => this.$store.state.PeriodTime, {
				onSuccess: () => this.touchDataUpdatedAt()
			})
			this._pollWorkOrder = createBoardPoll(() => this.$store.state.WorkOrderTime, {
				onSuccess: () => this.touchDataUpdatedAt()
			})
			this._pollAllWorkOrder = createBoardPoll(() => this.$store.state.WorkOrderTime, {
				onSuccess: () => this.touchDataUpdatedAt()
			})
		},
		computed: {
			displayList() {
				const len = this.WorkOrderList.length;
				const pageSize = 5;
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
						const statusMeta = this.getWorkOrderStatusMeta(item.WorkOrderStatus)
						this.$set(item, 'statusName', statusMeta.name)
						this.$set(item, 'statusColor', statusMeta.color)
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
				this.initTopChart()
				;['PlanAchvRate', 'OnTimeDeliveryRate', 'Iqclpr', 'Oqclpr'].forEach(key => {
					if (!this.charts[key]) return
					this.charts[key].setOption({
						yAxis: {
							axisLabel: {
								color: this.getTextColor(),
							}
						},
						xAxis: {
							axisLabel: {
								color: this.getTextColor()
							}
						},
						series: [{
							itemStyle: {
								color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store.state.barBackLight,
								borderRadius: 0
							},
						}, {
							label: {
								color: this.$store.state.getTextColor
							},
						}]
					})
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
			getDuration(item) {
				if (item.StdHours != null && item.StdHours !== '') {
					return parseFloat(Number(item.StdHours).toFixed(1))
				}
				const start = item.PlanStartAt || item.StartDateTime
				const end = item.PlanEndAt || item.EndDateTime
				if (!start || !end) {
					return '-'
				}
				let diff = this.$moment(end).diff(this.$moment(start))
				let hoursDiff = this.$moment.duration(diff).asHours();
				return parseFloat(hoursDiff.toFixed(1))
			},
			initAllCharts() {
				this.ensureServerToday().then(() => {
					this.initTopChart()
					this.initTrendCharts()
					this.getArea()
				})
			},
			buildPercentBarOption(arrX) {
				const dataY1 = (arrX || []).map(() => 0)
				return {
					grid: this.getCommonGrid(),
					animation: false,
					xAxis: {
						type: 'category',
						data: arrX,
						axisLabel: {
							color: this.getTextColor(),
							fontSize: this.$store.state.xAxisLabelSize,
						}
					},
					yAxis: {
						type: 'value',
						max: 100,
						axisLabel: {
							color: this.getTextColor(),
							fontSize: this.$store.state.yAxisLabelSize,
							formatter: '{value}%'
						},
						splitLine: false
					},
					series: [{
							data: dataY1.map(() => 100),
							type: 'bar',
							barWidth: '25%',
							barGap: '-100%',
							itemStyle: {
								color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store.state.barBackLight,
								borderRadius: 0
							},
							z: 1
						},
						{
							data: dataY1,
							type: 'bar',
							barWidth: '25%',
							itemStyle: {
								color: (params) => {
									const val = params.value
									if (val >= 92) {
										return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
											offset: 0,
											color: '#00d400'
										}, {
											offset: 1,
											color: '#00ad00'
										}])
									}
									if (val >= 85) {
										return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
											offset: 0,
											color: '#f9ea11'
										}, {
											offset: 1,
											color: '#ddd60e'
										}])
									}
									return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
										offset: 0,
										color: '#ff4c05'
									}, {
										offset: 1,
										color: '#da3a0a'
									}])
								},
								borderRadius: 0
							},
							label: {
								show: true,
								position: 'top',
								color: this.$store.state.getTextColor,
								distance: 4,
								formatter: (params) => {
									if (params.value > 0) {
										return parseFloat(Number(params.value).toFixed(2)) + '%'
									}
									return ''
								}
							},
							z: 2
						},
						{
							type: 'pictorialBar',
							symbol: 'rect',
							symbolSize: [15, 0],
							symbolOffset: [0, -6],
							symbolPosition: 'end',
							data: dataY1,
							itemStyle: {
								color: (params) => {
									const val = params.value
									if (val >= 92) return '#00d400'
									if (val >= 85) return '#f9ea11'
									return '#ff4c05'
								}
							},
						},
					]
				}
			},
			initTrendCharts() {
				const end = this.todayStr
				const start = this.$moment(end).add(-6, 'days').format('YYYY-MM-DD')
				const arrX = this.$getDaysBetween(start, end).map(d => this.$moment(d).format('MM/DD'))
				const list = [{
					ref: 'planAchvChart',
					key: 'PlanAchvRate'
				}, {
					ref: 'onTimeChart',
					key: 'OnTimeDeliveryRate'
				}, {
					ref: 'iqclprChart',
					key: 'Iqclpr'
				}, {
					ref: 'oqclprChart',
					key: 'Oqclpr'
				}]
				list.forEach(item => {
					const chartNode = this.getChartRef(item.ref)
					if (!chartNode || !chartNode.init) return
					const full = this.buildPercentBarOption(arrX)
					if (this.charts[item.key]) {
						this.charts[item.key].setOption(full, {
							lazyUpdate: true
						})
					} else {
						chartNode.init(echarts, chart => {
							chart.setOption(full)
							this.charts[item.key] = chart
						})
					}
				})
			},
			updatePercentTrend(chartKey, arrX, arrY) {
				if (!this.charts[chartKey]) return
				const maxArr = (arrY || []).map(() => 100)
				const symbolY = (arrY || []).map(a => ({
					value: a,
					symbol: 'rect',
					symbolSize: [15, 3],
					symbolOffset: [0, a > 0 ? -5 : -1],
					symbolPosition: 'end'
				}))
				this.charts[chartKey].setOption({
					animation: false,
					xAxis: { data: arrX },
					series: [{
						data: maxArr
					}, {
						data: arrY
					}, {
						data: symbolY
					}]
				}, {
					lazyUpdate: true
				})
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

			startRolling() {
				const pageSize = 5;
				this.stopRollProgress();
				// 如果数据不够，没必要开定时器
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
				if (this._pollDaily) this._pollDaily.stop()
				if (this._pollPeriod) this._pollPeriod.stop()
				if (this._pollWorkOrder) this._pollWorkOrder.stop()
				if (this._pollAllWorkOrder) this._pollAllWorkOrder.stop()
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
							this.AreaId = list.map(a => {
								return a.AreaId
							})
							this.getAreaDailyKpi()
							this.getAreaPeriodKpi()
							this.getWorkOrders(1)
							this.getAllWorkOrders()
						}
					}
				})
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
			fmtCubeDay(dimDay) {
				if (!dimDay) {
					return ''
				}
				return this.$moment(dimDay).format('YYYY-MM-DD')
			},
			queryCubeAreas(code, timeGranularity, areaIds, beginDate, endDate) {
				return Promise.all(areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: timeGranularity,
					SpaceGranularity: 20,
					DimArea: areaId,
					BeginDate: beginDate + ' 00:00:00',
					EndDate: endDate + ' 23:59:59'
				})))
			},
			loadDayPercent(code, areaIds) {
				if (!code) {
					return Promise.resolve(0)
				}
				const today = this.todayStr
				return this.queryCubeAreas(code, 40, areaIds, today, today).then(lists => {
					return this.avgNums(lists.map(list => this.pickCubePercent(list, true)))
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
				if (this.useKpiMockData) {
					this.$set(this.KpiObj, 'PlanAchvRate', 95.6)
					this.$set(this.KpiObj, 'OnTimeDeliveryRate', 93.2)
					this.$set(this.KpiObj, 'Iqclpr', 98.1)
					this.$set(this.KpiObj, 'Oqclpr', 97.4)
					this.updateGauge('timeState', this.KpiObj.PlanAchvRate)
					this.updateGauge('performanceState', this.KpiObj.OnTimeDeliveryRate)
					this.updateGauge('ZtOee', this.KpiObj.Iqclpr)
					this.updateGauge('chartOee', this.KpiObj.Oqclpr)
					done(true)
					return
				}
				this.ensureServerToday().then(() => Promise.all([
					this.loadDayPercent(map.PlanAchvRate, areaIds),
					this.loadDayPercent(map.OnTimeDeliveryRate, areaIds),
					this.loadDayPercent(map.Iqclpr, areaIds),
					this.loadDayPercent(map.Oqclpr, areaIds)
				])).then(([planAchv, onTime, iqclpr, oqclpr]) => {
					this.$set(this.KpiObj, 'PlanAchvRate', planAchv)
					this.$set(this.KpiObj, 'OnTimeDeliveryRate', onTime)
					this.$set(this.KpiObj, 'Iqclpr', iqclpr)
					this.$set(this.KpiObj, 'Oqclpr', oqclpr)
					this.updateGauge('timeState', planAchv)
					this.updateGauge('performanceState', onTime)
					this.updateGauge('ZtOee', iqclpr)
					this.updateGauge('chartOee', oqclpr)
					done(true)
				}).catch(() => {
					done(false)
				})
			},
			loadTrendByCode(code, areaIds, start, end) {
				const days = this.$getDaysBetween(start, end)
				if (!code) {
					return Promise.resolve(days.map(() => 0))
				}
				const reqs = areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: 40,
					SpaceGranularity: 20,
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
							return this.pickCubePercent(rows, true)
						})
						return this.avgNums(vals)
					})
				})
			},
			// 近30日趋势
			getAreaPeriodKpi() {
				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : (this.AreaId ? [this.AreaId] : [])
				if (!areaIds.length) {
					return
				}
				if (!this._pollPeriod || !this._pollPeriod.begin()) {
					return
				}
				const done = (ok) => this._pollPeriod.finish(ok, () => this.getAreaPeriodKpi())
				this.ensureServerToday().then(() => {
					const end = this.todayStr
					const start = this.$moment(end).add(-6, 'days').format('YYYY-MM-DD')
					const map = this.kpiCodeMap || {}
					const dataX = this.$getDaysBetween(start, end).map(d => this.$moment(d).format('MM/DD'))
					return Promise.all([
						this.loadTrendByCode(map.PlanAchvRate, areaIds, start, end),
						this.loadTrendByCode(map.OnTimeDeliveryRate, areaIds, start, end),
						this.loadTrendByCode(map.Iqclpr, areaIds, start, end),
						this.loadTrendByCode(map.Oqclpr, areaIds, start, end)
					]).then(([yPlan, yOnTime, yIqclpr, yOqclpr]) => {
						this.updatePercentTrend('PlanAchvRate', dataX, yPlan)
						this.updatePercentTrend('OnTimeDeliveryRate', dataX, yOnTime)
						this.updatePercentTrend('Iqclpr', dataX, yIqclpr)
						this.updatePercentTrend('Oqclpr', dataX, yOqclpr)
						done(true)
					})
				}).catch(() => {
					done(false)
				})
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
				this.$http
					.post('/api/DataViz/GetAreaWorkOrderOverview?areaIds=' + areaIds.join(','), JSON.stringify(
						sortFilter))
					.then(res => {
						done(true)
						if (!this.$isApiSuccess(res)) {
							return
						}
						let result = this.$getApiData(res).Collection || []
						result.sort((a, b) => {
							const areaA = (a.DeptName || '').toString()
							const areaB = (b.DeptName || '').toString()
							const areaCmp = areaA.localeCompare(areaB, 'zh-CN', {
								numeric: true
							})
							if (areaCmp !== 0) {
								return areaCmp
							}
							const wcA = (a.WorkCenterName || a.WorkCenterCode || '').toString()
							const wcB = (b.WorkCenterName || b.WorkCenterCode || '').toString()
							return wcA.localeCompare(wcB, 'zh-CN', {
								numeric: true
							})
						})
						result.forEach(item => {
							const goodQty = Number(item.GoodQty != null ? item.GoodQty : 0)
							const out = Number(item.OutputQty != null ? item.OutputQty : (item.CpltQty || 0))
							const planQty = Number(item.Qty || 0)
							const p = !planQty ? 0 : Math.min(100, parseFloat(((out / planQty) * 100).toFixed(0)))
							this.$set(item, 'Percent', p)
							this.$set(item, 'qtyPercent', p)
							this.$set(item, 'yieldText', this.$safeFormatNumber(goodQty, 0) + ' / ' + this
								.$safeFormatNumber(out, 0) + ' / ' + this.$safeFormatNumber(planQty, 0))
							// 颜色：合格数/完工数；达成率颜色：完工数/工单数
							this.$set(item, 'qualityLevel', this.getRatioLevel(goodQty, out))
							this.$set(item, 'attainLevel', this.getRatioLevel(out, planQty))
							const statusMeta = this.getWorkOrderStatusMeta(item.WorkOrderStatus)
							this.$set(item, 'statusName', statusMeta.name)
							this.$set(item, 'statusColor', statusMeta.color)
						})
						this.WorkOrderList = result
						this.WaitingNum = result.filter(a => a.WorkOrderStatus == 200).length
						this.RunningNum = result.filter(a => a.WorkOrderStatus == 210).length
						this.SuspendNum = result.filter(a => a.WorkOrderStatus == 220).length
						if (n == 1) {
							this.startRolling();
						}
					}).catch(() => {
						done(false)
					})
			},
			getAllWorkOrders() {
				if (!this.AreaId || (Array.isArray(this.AreaId) && this.AreaId.length == 0)) {
					return
				}
				if (!this._pollAllWorkOrder || !this._pollAllWorkOrder.begin()) {
					return
				}
				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : [this.AreaId]
				const sortFilter = {
					FilterConditions: [{
						FieldName: 'WorkOrderStatus',
						FieldValues: [200, 210, 220, 300],
						Operator: 'Or'
					}]
				}
				const done = (ok) => this._pollAllWorkOrder.finish(ok, () => this.getAllWorkOrders())
				this.ensureServerToday().then(() => this.$http
					.post('/api/DataViz/GetAreaWorkOrderOverview?areaIds=' + areaIds.join(','), JSON.stringify(
						sortFilter)))
					.then(res => {
						done(true)
						if (!this.$isApiSuccess(res)) {
							return
						}
						const result = this.$getApiData(res).Collection || []
						const today = this.todayStr
						const inToday = (item) => {
							const start = item.PlanStartAt || item.StartDateTime
							const end = item.PlanEndAt || item.EndDateTime
							if (!start || !end) {
								return false
							}
							const startStr = this.$moment(start).format('YYYY-MM-DD')
							const endStr = this.$moment(end).format('YYYY-MM-DD')
							return today >= startStr && today <= endStr
						}
						// 今日在制：计划落在今日且状态为待生产/进行中/已挂起/已关闭
						const arr1 = result.filter(a => inToday(a) && [200, 210, 220, 300].indexOf(a
							.WorkOrderStatus) > -1)
						this.todayNum1 = arr1.length
						// 已完工
						const arr2 = result.filter(a => inToday(a) && a.WorkOrderStatus == 300)
						this.todayNum2 = arr2.length
						// 未完工
						this.todayNum3 = this.todayNum1 - this.todayNum2 >= 0 ? this.todayNum1 - this.todayNum2 : 0
					}).catch(() => {
						done(false)
					})
			},
			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
			},
			// 【调整】压缩图表留白，把 bottom 和 left 压紧
			getCommonGrid() {
				return {
					top: 28,
					left: '1%',
					right: '2%',
					bottom: '2%',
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

			initTopChart() {
				const ringColor = [
					[0.85, "#ff4b54"],
					[0.92, "#e6be38"],
					[1, "#07a16e"],
				]
				const axisLabelFormatter = function(v) {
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
							show: false,
							distance: 0,
							length: 8,
							lineStyle: {
								color: this.$store.state.getLineColor,
								width: 1
							}
						},
						axisLabel: {
							show: true,
							color: this.$store.state.getTextColor,
							distance: -6,
							textStyle: {
								fontSize: 13
							},
							formatter: axisLabelFormatter
						},
						axisLine: {
							show: true,
							lineStyle: {
								width: 7,
								shadowBlur: 0,
								color: ringColor,
							},
						},
						splitLine: {
							show: false,
						},
						pointer: {
							width: 2,
							itemStyle: {
								color: '#ff4b54'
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
							value: 0,
							name: ""
						}],
					}]
				}
				const gauges = [{
					ref: 'timeState',
					key: 'timeState'
				}, {
					ref: 'performanceState',
					key: 'performanceState'
				}, {
					ref: 'ZtOee',
					key: 'ZtOee'
				}, {
					ref: 'chartOee',
					key: 'chartOee'
				}]
				gauges.forEach(item => {
					const chartNode = this.getChartRef(item.ref)
					if (!chartNode || !chartNode.init) return
					const opt = JSON.parse(JSON.stringify(options))
					opt.series[0].axisLine.lineStyle.color = ringColor
					opt.series[0].axisLabel.formatter = axisLabelFormatter
					opt.series[0].data[0].value = 0
					if (this.charts[item.key]) {
						this.charts[item.key].setOption(opt)
					} else {
						chartNode.init(echarts, chart => {
							chart.setOption(opt)
							this.charts[item.key] = chart
						})
					}
				})
			},

		}
	};
</script>
<style lang="less">
	@import '@/common/css/skin.less';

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

	.screen-wrapper-2 .roll-progress {
		background: linear-gradient(
			180deg,
			transparent calc(50% - 1.5px),
			rgba(80, 120, 170, 0.25) calc(50% - 1.5px),
			rgba(80, 120, 170, 0.25) calc(50% + 1.5px),
			transparent calc(50% + 1.5px)
		);
	}

	.screen-wrapper-2 .roll-progress-fill {
		background: linear-gradient(90deg, #1a5fcc 0%, #1a8fff 35%, #1fd6ff 78%, #e8fbff 100%);
	}

	.screen-wrapper-2 .roll-countdown {
		opacity: 0.75;
	}

	.footer-devices-monitor {
		flex: none !important;
		min-height: 0;
		padding-bottom: 8px;
	}

	.footer-devices-monitor .monitor-card {
		flex: none;
		width: 100%;
		height: auto;
	}

	.footer-devices-monitor .table-out {
		height: 328px !important; /* 表头48 + 5行*56 */
		overflow: hidden;
	}

	.footer-devices-monitor .table-body {
		height: 280px; /* 5*56 */
		overflow: hidden;
	}

	/* 底部 KPI 趋势图：压缩标题与绘图区间距 */
	.footer-devices:not(.footer-devices-monitor) .chart-header {
		padding: 12px 12px 2px;
		margin-bottom: 0;
	}

	.footer-devices:not(.footer-devices-monitor) .chart-content {
		padding: 4px 10px 8px;
	}

	.table-out {
		.table-head {
			height: 48px;
			font-size: 22px;
		}

		.table-row {
			height: 56px;
			font-size: 22px;
			line-height: 56px;
			box-sizing: border-box;
		}
	}

	.status-text {
		font-size: 22px;
		font-weight: 600;
	}

	.status-name {
		padding: 0px 6px;
		border-radius: 4px;
		font-size: 15px;
		height: 26px;
		width: 45px;
		line-height: 28px;
		color: #fff;
	}

	.status-blue {
		background-color: #7a5fee;
	}

	.status-green {
		background-color: #30c177;
	}

	.status-orange {
		background-color: #fe9d3e;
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

	.table-col-right {
		justify-content: flex-end;
		text-align: right;
		padding-right: 6px;
		box-sizing: border-box;
	}

	.datetime-col {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		line-height: 56px;
		height: 56px;
		overflow: hidden;
		white-space: nowrap;
	}

	.yield-col {
		padding: 0 8px;
		box-sizing: border-box;
	}

	.yield-bar-wrap {
		position: relative;
		width: 100%;
		height: 22px;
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
	}

	.screen-wrapper-1 .kpi-card {
		background: #262639;
		border-radius: 6px;
		border: none;
	}

	.screen-wrapper-1 {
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
</style>