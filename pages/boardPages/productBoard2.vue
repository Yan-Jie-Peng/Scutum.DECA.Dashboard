<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board :boardName="boardName"></header-board>
			<view class="main-content" style="flex: 1;padding-bottom: 0;">
				<view class="right-panel " style="margin-right: 15px;">
					<view class="main-content" style="flex: 1;padding: 0;">

						<view class="kpi-card" style="justify-content: flex-start;">
							<view class="kpi-title">达成率</view>
							<view class="chart-content">
								<l-echart ref="achievementState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin:0 0 15px 15px;">
							<view class="kpi-title">综合效率</view>
							<view class="chart-content">
								<l-echart ref="totalState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin:0 0 15px 15px;">
							<view class="kpi-title">工单完工入库率</view>
							<view class="chart-content">
								<l-echart ref="goodState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 15px 15px; ">
							<view class="kpi-title">人均时产能UPPH</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								{{KpiObj.Pph?$safeFormatNumber(KpiObj.Pph):0}}
								<text :class="['trend',KpiObj.PphTrendColor]">
									{{KpiObj.PphTrendValue}}%
									<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.PphTrendColor=='green'"></i>
									<i class="scutumfont scutum-xiangxia4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text> {{KpiObj.PphAvg}}</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 15px;">
							<view class="kpi-title">产距时间CT</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								{{KpiObj.RealCt?$safeFormatNumber(KpiObj.RealCt):0}}
								<text :class="['trend',KpiObj.RealCtTrendColor]">
									{{KpiObj.RealCtTrendValue}}%
									<i class="scutumfont scutum-xiangxia4" v-if="KpiObj.RealCtTrendColor=='green'"></i>
									<i class="scutumfont scutum-xiangshang4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text> {{KpiObj.RealCtAvg}}</view>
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
							<view class="kpi-title">生产监控</view>
							<view class="kpi-value" style="margin-top: 50px;height: calc(100% - 50px);">
								<view class="table-out" style="height: 100%;padding: 4px 0 0 0;">
									<view class='table-head'>
										<view class='table-col' style="flex:1">ERP工单号</view>
										<view class='table-col' style="flex:2">产品编码</view>
										<view class='table-col' style="flex:3;">产品名称</view>
										<view class='table-col' style="flex:0.6">数量</view>
										<view class='table-col' style="flex:1">状态</view>
										<view class='table-col' style="flex:1">生产中心</view>
										<!-- <view class='table-col' style="flex:1">模具</view> -->
									</view>
									<view class="table-body" v-show="displayList.length>0">
										<view class="table-row" v-for="item,index in displayList" :key="index">
											<view class="table-col" style="flex:1">{{item.MfgOrderNo}}</view>
											<view class="table-col" style="flex:2;;display: block;">
												<view
													style="text-align: left;padding: 0 30px;box-sizing: border-box;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;">
													{{item.ProductCode}}
												</view>
											</view>
											<view class="table-col" style="flex:3;display: block;">
												<view
													style="text-align: left;padding: 0 10px;box-sizing: border-box;overflow: hidden;text-overflow: ellipsis;white-space: nowrap;">
													{{item.ProductName}}
												</view>
											</view>
											<view class="table-col table-col-right" style="flex:0.6">{{$safeFormatNumber(item.Qty,0)}}</view>
											<view class="table-col" style="flex:1">
												<text class="status-text" :style="{color: item.statusColor}">{{item.statusName}}</text>
											</view>
											<view class="table-col" style="flex:1">{{item.WorkCenterName}}</view>
											<!-- <view class="table-col" style="flex:1">M000{{index+1}}</view> -->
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
					<view class="kpi-card" style="margin-bottom: 0;flex:1;padding: 0;">
						<view class="chart-header" style="margin-top: 0;">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>生产异常TOP</text>
						</view>
						<view class="chart-content" style="margin-top: 0;padding: 6px;">
							<l-echart ref="andonChart"></l-echart>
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
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>达成率</text>
						</view>
						<view class="chart-content" style="margin-top: 0;">
							<l-echart ref="AttainmentRateChart"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="margin-bottom: 0;flex:1;margin-top: 10px;padding: 0;">
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>综合效率</text>
						</view>
						<view class="chart-content" style="margin-top: 0;">
							<l-echart ref="OpeChart"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="margin-bottom: 0;flex:1;margin-top: 10px;padding: 0;">
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i>工单完工入库趋势</text>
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
	let timerDaily;
	let timerWorkOrder;
	import moment from "@/common/js/moment.js"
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


				deviceList: [],
				WorkOrderList: [],
				currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2, //1 深色 ；2 浅色
				boardName: "",
				showSubtitle: false,
				AreaList: [],
				AreaCode: '',
				AreaId: "",
				KpiObj: {},
				useKpiMockData: false,
				kpiCodeMap: {
					AttainmentRate: 'ProdAchvRate', // 达成率
					Ope: 'Ope', // 综合效率
					QualityRate: '', // 工单完工入库率（暂空）
					Pph: 'Pph', // 人均时产能
					RealCt: '' // 产距时间（暂空）
				},
				state_3010_len: '-',
				state_3020_len: '-',
				state_3030_len: '-',
				state_3040_len: '-',
			};
		},
		computed: {
			displayList() {
				const len = this.WorkOrderList.length;
				// 1. 如果长度小于等于17，直接返回全部
				if (len <= 17) {
					return this.WorkOrderList;
				}

				// 2. 如果超过17个，利用取模运算实现循环读取
				const result = [];
				for (let i = 0; i < 17; i++) {
					const targetIndex = (this.startIndex + i) % len;
					result.push(this.WorkOrderList[targetIndex]);
				}
				return result;
			}
		},
		onLoad(option) {
			this.boardName = option.name
			this.AreaCode = option.AreaCode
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
				this.initOeeChart();
				this.initAndonChart();
				this.getArea()
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
				let dateArr = this.$getDaysBetween(start, end)
				let arrX = []
				dateArr.forEach(item => {
					arrX.push(moment(item).format("MM/DD"))
				})
				this.initOutputChart(arrX, []);
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

			startRolling() {
				// 如果数据不够，没必要开定时器
				if (this.WorkOrderList.length <= 17) return;
				if (this.timer) {
					clearTimeout(this.timer)
				}
				this.timer = setInterval(() => {
					if (this.startIndex + 17 >= this.WorkOrderList.length) {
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

				if (timerDevice) {
					clearTimeout(timerDevice)
				}
				if (timerDaily) {
					clearTimeout(timerDaily)
				}
				if (timerWorkOrder) {
					clearTimeout(timerWorkOrder)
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
				if (timerPeriod) {
					clearTimeout(timerPeriod)
				}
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
						}
					}
				})
			},

			getChangePercent(val0, val1) { //val0当前值 ，val1本周平均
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
				let n = Number(value) * 100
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
			// 越大越好
			applyKpiTrend(field, cur, avg) {
				this.$set(this.KpiObj, field, cur)
				this.$set(this.KpiObj, field + 'Avg', avg)
				const change = this.getChangePercent(cur, avg)
				let trendValue = 0
				let trendColor = 'green'
				let trend = 'up'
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
				this.$set(this.KpiObj, field + 'Trend', trend)
				this.$set(this.KpiObj, field + 'TrendValue', trendValue)
				this.$set(this.KpiObj, field + 'TrendColor', trendColor)
			},
			// 越小越好（产距 CT）
			applyKpiTrendLowerBetter(field, cur, avg) {
				this.$set(this.KpiObj, field, cur)
				this.$set(this.KpiObj, field + 'Avg', avg)
				const change = this.getChangePercent(cur, avg)
				let trendValue = 0
				let trendColor = 'green'
				let trend = 'down'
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
				this.$set(this.KpiObj, field + 'Trend', trend)
				this.$set(this.KpiObj, field + 'TrendValue', trendValue)
				this.$set(this.KpiObj, field + 'TrendColor', trendColor)
			},
			loadKpiByCode(field, code, areaIds, today, weekStart) {
				if (!code) {
					this.applyKpiTrend(field, 0, 0)
					return Promise.resolve()
				}
				const dayBegin = today + ' 00:00:00'
				const dayEnd = today + ' 23:59:59'
				const weekBegin = weekStart + ' 00:00:00'
				const weekEnd = today + ' 23:59:59'
				const dayReqs = areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: 40, // Day
					SpaceGranularity: 20, // Area
					DimArea: areaId,
					BeginDate: dayBegin,
					EndDate: dayEnd
				}))
				const weekReqs = areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: 30, // Week
					SpaceGranularity: 20, // Area
					DimArea: areaId,
					BeginDate: weekBegin,
					EndDate: weekEnd
				}))
				return Promise.all([Promise.all(dayReqs), Promise.all(weekReqs)]).then(([dayLists, weekLists]) => {
					const capAt100 = field !== 'Ope'
					const dayVals = dayLists.map(list => this.pickCubePercent(list, capAt100))
					const weekVals = weekLists.map(list => this.pickCubePercent(list, capAt100))
					this.applyKpiTrend(field, this.avgNums(dayVals), this.avgNums(weekVals))
				})
			},
			loadKpiRawByCode(field, code, areaIds, today, weekStart, lowerBetter = false) {
				if (!code) {
					if (lowerBetter) {
						this.applyKpiTrendLowerBetter(field, 0, 0)
					} else {
						this.applyKpiTrend(field, 0, 0)
					}
					return Promise.resolve()
				}
				const dayBegin = today + ' 00:00:00'
				const dayEnd = today + ' 23:59:59'
				const weekBegin = weekStart + ' 00:00:00'
				const weekEnd = today + ' 23:59:59'
				const dayReqs = areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: 40,
					SpaceGranularity: 20,
					DimArea: areaId,
					BeginDate: dayBegin,
					EndDate: dayEnd
				}))
				const weekReqs = areaIds.map(areaId => this.queryIndicatorCube({
					IndicatorCode: code,
					TimeGranularity: 30,
					SpaceGranularity: 20,
					DimArea: areaId,
					BeginDate: weekBegin,
					EndDate: weekEnd
				}))
				return Promise.all([Promise.all(dayReqs), Promise.all(weekReqs)]).then(([dayLists, weekLists]) => {
					const dayVals = dayLists.map(list => this.pickCubeRaw(list))
					const weekVals = weekLists.map(list => this.pickCubeRaw(list))
					const cur = this.avgNums(dayVals)
					const avg = this.avgNums(weekVals)
					if (lowerBetter) {
						this.applyKpiTrendLowerBetter(field, cur, avg)
					} else {
						this.applyKpiTrend(field, cur, avg)
					}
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
				const scheduleNext = () => {
					if (timerDaily) {
						clearTimeout(timerDaily)
					}
					timerDaily = setTimeout(() => {
						this.getAreaDailyKpi()
					}, this.$store.state.dailyTime)
				}

				if (this.useKpiMockData) {
					this.applyKpiTrend('AttainmentRate', 95.6, 96.2)
					this.applyKpiTrend('Ope', 96.5, 95.8)
					this.applyKpiTrend('QualityRate', 0, 0)
					this.applyKpiTrend('Pph', 120, 110)
					this.applyKpiTrendLowerBetter('RealCt', 0, 0)
					this.updateGauge('achievement', this.KpiObj.AttainmentRate)
					this.updateGauge('total', this.KpiObj.Ope)
					this.updateGauge('chartOee', this.KpiObj.QualityRate)
					scheduleNext()
					return
				}

				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : (this.AreaId ? [this.AreaId] : [])
				if (!areaIds.length) {
					return
				}
				const today = this.$moment().format('YYYY-MM-DD')
				const weekStart = this.$moment().startOf('week').format('YYYY-MM-DD')
				const map = this.kpiCodeMap || {}

				Promise.all([
					this.loadKpiByCode('AttainmentRate', map.AttainmentRate, areaIds, today, weekStart),
					this.loadKpiByCode('Ope', map.Ope, areaIds, today, weekStart),
					this.loadKpiByCode('QualityRate', map.QualityRate, areaIds, today, weekStart),
					this.loadKpiRawByCode('Pph', map.Pph, areaIds, today, weekStart, false),
					this.loadKpiRawByCode('RealCt', map.RealCt, areaIds, today, weekStart, true)
				]).then(() => {
					this.updateGauge('achievement', this.KpiObj.AttainmentRate)
					this.updateGauge('total', this.KpiObj.Ope)
					this.updateGauge('chartOee', this.KpiObj.QualityRate)
					scheduleNext()
				}).catch(() => {
					scheduleNext()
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
				const start = this.$moment().add(-6, 'days').format('YYYY-MM-DD')
				const end = this.$moment().format('YYYY-MM-DD')
				const map = this.kpiCodeMap || {}
				const dataX1 = this.$getDaysBetween(start, end).map(d => this.$moment(d).format('MM/DD'))
				const scheduleNext = () => {
					if (timerPeriod) {
						clearTimeout(timerPeriod)
					}
					timerPeriod = setTimeout(() => {
						this.getAreaPeriodKpi()
					}, this.$store.state.PeriodTime)
				}

				Promise.all([
					this.loadTrendByCode(map.AttainmentRate, areaIds, start, end, true),
					this.loadTrendByCode(map.Ope, areaIds, start, end, true),
					this.loadTrendByCode(map.QualityRate, areaIds, start, end, true)
				]).then(([yAttain, yOpe, yQuality]) => {
					this.getOutputData(dataX1, yAttain)
					this.getTimeOeeData(dataX1, yOpe)
					this.getPerformanceOeeData(dataX1, yQuality)
					scheduleNext()
				}).catch(() => {
					scheduleNext()
				})
			},

			//达成率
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
			//综合效率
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
						return parseFloat(Number(params.value).toFixed(2))+'%'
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
				chartNodeOutput.init(echarts, chart => {
					chart.setOption(option0);
					this.charts.AttainmentRate = chart;
					// this.getOutputData()
				});
				//综合效率
				const chartNodeTimeOee = this.getChartRef('OpeChart');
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
				chartNodeTimeOee.init(echarts, chart => {
					chart.setOption(option1);
					this.charts.Ope = chart;
					// this.getTimeOeeData()
				});
				//工单完工入库 

				const chartNodePerformance = this.getChartRef('QualityRateChart');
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
				chartNodePerformance.init(echarts, chart => {
					chart.setOption(option2);
					this.charts.QualityRate = chart;
					// this.getPerformanceOeeData()
				});
			},
			// 工单完工入库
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
					}).catch(e => {})
				})
			},
			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
			},
			getAlarmData() {
				if (timerAlarm) {
					clearTimeout(timerAlarm)
				}
				timerAlarm = setTimeout(() => {
					this.getAlarmData()
				}, this.$store.state.AlarmTime)
				let start = moment().add(-6, 'days').format("YYYY-MM-DD 00:00:00")
				let end = moment().format("YYYY-MM-DD 23:59:59")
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
				//达成率    
				const chartNodeAchievement = this.getChartRef('achievementState');
				if (!chartNodeAchievement || !chartNodeAchievement.init) return;
				let optionsAchievement = JSON.parse(JSON.stringify(options))
				optionsAchievement.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.92, "#e6be38"], //黄字 #e7be38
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
				//综合 
				const chartNodeTotal = this.getChartRef('totalState');
				if (!chartNodeTotal || !chartNodeTotal.init) return;
				let optionsTotal = JSON.parse(JSON.stringify(options))
				optionsTotal.series[0].axisLine.lineStyle.color = [
					[0.60, "#ff4b54"],
					[0.85, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsTotal.series[0].data[0].value = 90 //值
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
				//工单完工入库率
				const chartNode = this.getChartRef('goodState');
				if (!chartNode || !chartNode.init) return;
				let optionsGoodState = JSON.parse(JSON.stringify(options))
				optionsGoodState.series[0].axisLine.lineStyle.color = [
					[0.95, "#ff4b54"],
					[0.99, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsGoodState.series[0].data[0].value = 99.6 //值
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
							right: '10%',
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
								fontSize: this.$store.state.yAxisLabelSize,
								color: this.$store.state.getTextColor
							}
						},
						series: [{
							type: 'bar',
							data: [100, 100, 100, 100, 100],
							barWidth: '25%',
							barGap: '-100%', // 调整柱形间的距离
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
				const scheduleNext = () => {
					if (timerWorkOrder) {
						clearTimeout(timerWorkOrder)
					}
					timerWorkOrder = setTimeout(() => {
						this.getWorkOrders()
					}, this.$store.state.WorkOrderTime)
				}
				this.$http
					.post('/api/DataViz/GetAreaWorkOrderOverview?areaIds=' + areaIds.join(','), JSON.stringify(
						sortFilter))
					.then(res => {
						scheduleNext()
						if (!this.$isApiSuccess(res)) {
							return
						}
						let result = this.$getApiData(res).Collection || []
						result.forEach(item => {
							const cplt = item.OutputQty != null ? item.OutputQty : (item.CpltQty || 0)
							const p = item.Qty == 0 ? 0 : parseFloat(((cplt / item.Qty) * 100).toFixed(0))
							this.$set(item, 'Percent', p)
							const statusMeta = this.getWorkOrderStatusMeta(item.WorkOrderStatus)
							this.$set(item, 'statusName', statusMeta.name)
							this.$set(item, 'statusColor', statusMeta.color)
						})
						this.WorkOrderList = result
						if (n == 1) {
							this.startRolling();
						}
					}).catch(() => {
						scheduleNext()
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
		height: 816px;
		overflow: auto;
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

	.table-out {
		height: calc(100% - 56px);
	}

	.table-body {
		height: 100%;
	}

	.table-row {
		line-height: 20px;
		padding: 10px 0;
		align-items: center;
	}

	.chart-content {
		margin-top: 40px;
		padding: 0;
	}

	.screen-wrapper-1 .left-panel {
		background: inherit;
	}

	.table-body {
		overflow: hidden;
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
		font-size: 16px;
		font-weight: 600;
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
		padding: 6px 0;
	}

	.dashboard-container-subtitle .table-row {
		padding: 5px 0;
	}
</style>