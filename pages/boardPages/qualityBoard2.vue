<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board boardName="quality"></header-board>
			<view class="main-content" style="flex: 1;padding: 0 10px;">
				<view class="right-panel">
					<view style="height: 60%;display: flex;">
						<view class="left-panel" style="width: 40%;">

							<view class="chart-header"><text class="title"><i
										class="scutumfont scutum-zhuzhuangtu"></i>TOP5缺陷柏拉图</text></view>
							<view class="chart-content" style="padding-bottom: 0;">
								<l-echart ref="qualityChart"></l-echart>
							</view>
							<view class="table-out" style="padding-top: 0;height: calc(45%);overflow: hidden;">
								<view class='table-head'>
									<view class='table-col' style="flex:2">Defect Symptom</view>
									<view class='table-col' style="flex:1;white-space: nowrap;">Qty of defect</view>
									<view class='table-col' style="flex:1">Individual</view>
									<view class='table-col' style="flex:1">Cumulated</view>
									<view class='table-col' style="flex:1">Actual</view>
								</view>
								<view class="table-body">
									<view class="table-row" v-for="(item,index) in topList" :key='index'>
										<view class="table-col" style="flex:2;font-size: 15px;line-height: 16px;">
											<view>{{item.name}}</view>
											<view>{{item.ProductSpc}}</view>
										</view>
										<view class="table-col table-col-value" style="flex:1">{{item.num}}</view>
										<view class="table-col table-col-value" style="flex:1">{{item.percent2}}%</view>
										<view class='table-col table-col-value' style="flex:1">{{item.percent1}}%</view>
										<view class="table-col table-col-value" style="flex:1">
											{{getActualNum(item.num)}}%
										</view>
									</view>

									<view class="table-row table-head" style="font-weight: normal;">
										<view class="table-col" style="flex:2;font-size:16px">TOTAL(TOP5)</view>
										<view class="table-col" style="flex:1">{{TotalNum}}</view>
										<view class="table-col" style="flex:1"></view>
										<view class='table-col' style="flex:1"></view>
										<view class="table-col" style="flex:1"></view>
									</view>
									<view class="table-row table-head" style="font-weight: normal;">
										<view class="table-col" style="flex:2;font-size:16px">TOTAL(ALL)</view>
										<view class="table-col table-col-value" style="flex:1">{{TotalNum}}</view>
										<view class="table-col" style="flex:1"></view>
										<view class='table-col' style="flex:1"></view>
										<view class="table-col" style="flex:1"></view>
									</view>
								</view>
							</view>

						</view>
						<view class="right-panel">
							<view class="chart-box" style="margin-right: 0;">

								<view class="chart-header"><text class="title"><i
											class="scutumfont scutum-zhuzhuangtu"></i>TOP1不良趋势</text></view>
								<view class="chart-content">
									<l-echart ref="goodRateChart"></l-echart>
								</view>
							</view>
						</view>

					</view>
					<view class="footer-devices"
						style="height: 40%;margin-top: 12px;padding-left: 0;padding-right: 0px;">
						<view class="chart-row">
							<view class="chart-box" style="margin-left: 0;">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i> 冲压良率趋势</text>

								</view>
								<view class="chart-content">
									<l-echart ref="outputChart"></l-echart>
								</view>
							</view>

							<view class="chart-box">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>五金加工良率趋势</text>

								</view>
								<view class="chart-content">
									<l-echart ref="timeOeeChart"></l-echart>
								</view>
							</view>

							<view class="chart-box">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>注塑良率趋势</text>

								</view>

								<view class="chart-content">
									<l-echart ref="performanceChart"></l-echart>
								</view>
							</view>
							<view class="chart-box">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>自动化组装良率趋势</text>

								</view>

								<view class="chart-content">
									<l-echart ref="ZzChart"></l-echart>
								</view>
							</view>
							<view class="chart-box">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>手工线良率趋势</text>

								</view>

								<view class="chart-content">
									<l-echart ref="SGChart"></l-echart>
								</view>
							</view>
							<view class="chart-box" style="margin-right: 0;">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>开关良率趋势</text>

								</view>
								<view class="chart-content">
									<l-echart ref="KGChart"></l-echart>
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
	let timerPeriodCY;
	let timerPeriodWJ;
	let timerPeriodZS;
	let timerPeriodZZ;
	let timerPeriodSG;
	let timerPeriodKG;
	import moment from "@/common/js/moment.js"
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
				ActualNum: 0,
				topList: [],
				TotalNum: [],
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
				AreaId: []
			};
		},
		computed: {},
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
			uni.$off('changeSkin')
			this.stopRolling();
		},
		beforeDestroy() {
			uni.offWindowResize(this.reRenderScaleAndCharts);
			Object.values(this.charts).forEach(chart => chart && chart.dispose());
			this.stopRolling();
		},
		methods: {
			stopRolling() {

				if (timerOutPut) {
					clearTimeout(timerOutPut)
				}
				if (timerPeriodCY) {
					clearTimeout(timerPeriodCY)
				}
				if (timerPeriodWJ) {
					clearTimeout(timerPeriodWJ)
				}
				if (timerPeriodZS) {
					clearTimeout(timerPeriodZS)
				}
				if (timerPeriodZZ) {
					clearTimeout(timerPeriodZZ)
				}
				if (timerPeriodSG) {
					clearTimeout(timerPeriodSG)
				}
				if (timerPeriodKG) {
					clearTimeout(timerPeriodKG)
				}
			},
			setVisibleSubtitle(val) {
				this.showSubtitle = val
			},
			updateSkin() {
				this.initQualityChart()
				this.initgoodRateChart()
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					}, {
						label:{
							color:this.$store.state.getTextColor
						},
					}]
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					}, 
					{
						label:{
							color:this.$store.state.getTextColor
						},
					}]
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					},{
						label:{
							color:this.$store.state.getTextColor
						},
					} ]
				})
				this.charts.ZzOee.setOption({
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					},{
						label:{
							color:this.$store.state.getTextColor
						},
					} ]
				})
				this.charts.SGOee.setOption({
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					}, {
						label:{
							color:this.$store.state.getTextColor
						},
					}]
				})
				this.charts.KGOee.setOption({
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					}, {
						label:{
							color:this.$store.state.getTextColor
						},
					}]
				})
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
			getActualNum(num) {
				let percent = this.ActualNum > 0 ? parseFloat((num / this.ActualNum * 100).toFixed(2)) : 0
				return percent <= 100 ? percent : 100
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
				this.initQualityChart()
				this.initOutputChart([], []);
				this.initgoodRateChart();
				this.getArea()
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
			},
			getCommonGrid() {
				return {
					top: '15%',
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
						color: this.$store.state.getLineColor,
						type: 'solid'
					}
				};

			},

			getArea() {
				this.$http.post("/api/FactoryModel/GetAreaList", "{}").then(res => {
					if (res.data.status == 200) {
						let result = JSON.parse(res.data.data).Collection
						this.AreaList = result
						let list = this.AreaList
						if (list.length == 0) {
							return
						} else {
							let AreaChongYa = list.find(a => { //冲压
								return a.AreaCode == '35110100-1'
							})
							if (AreaChongYa) {
								this.getAreaPeriodKpi(AreaChongYa.AreaId, '冲压')
							}
							let AreaWuJin = list.find(a => { //五金
								return a.AreaCode == '35110300-1'
							})
							if (AreaWuJin) {
								this.getAreaPeriodKpi(AreaWuJin.AreaId, '五金')
							}
							let AreaZhuSu = list.find(a => { //注塑
								return a.AreaCode == '35110200-1'
							})
							if (AreaZhuSu) {
								this.getAreaPeriodKpi(AreaZhuSu.AreaId, '注塑')
							}
							let AreaZuZhuang = list.find(a => { //自动化组装
								return a.AreaCode == '35110000-3'
							})
							if (AreaZuZhuang) {
								this.getAreaPeriodKpi(AreaZuZhuang.AreaId, '组装')
							}
							let AreaShouGong = list.find(a => { //手工线
								return a.AreaCode == '35110000-1'
							})
							if (AreaShouGong) {
								this.getAreaPeriodKpi(AreaShouGong.AreaId, '手工线')
							}
							let AreaKaiGuan = list.find(a => { //开关
								return a.AreaCode == '35110002-1'
							})
							if (AreaKaiGuan) {
								this.getAreaPeriodKpi(AreaKaiGuan.AreaId, '开关')
							}
						}
					}
				})
			},
			//近7日-曲线图
			getAreaPeriodKpi(AreaId, name) {
				let start = this.$moment().add(-6, "days").format("YYYY-MM-DD")
				let end = this.$moment().format("YYYY-MM-DD")
				return new Promise(resolve => {
					this.$http.post("/api/PerfAnalysis/GetAreaPeriodKpi?beginDateTime=" + start + "&endDateTime=" +
						end, JSON.stringify([AreaId])).then(res => {
						if (name == '冲压') {
							if (timerPeriodCY) {
								clearTimeout(timerPeriodCY)
							}
							timerPeriodCY = setTimeout(() => {
								this.getAreaPeriodKpi(AreaId, name)
							}, this.$store.state.PeriodTime)
						} else if (name == '五金') {
							if (timerPeriodWJ) {
								clearTimeout(timerPeriodWJ)
							}
							timerPeriodWJ = setTimeout(() => {
								this.getAreaPeriodKpi(AreaId, name)
							}, this.$store.state.PeriodTime)
						} else if (name == '注塑') {
							if (timerPeriodZS) {
								clearTimeout(timerPeriodZS)
							}
							timerPeriodZS = setTimeout(() => {
								this.getAreaPeriodKpi(AreaId, name)
							}, this.$store.state.PeriodTime)
						} else if (name == '组装') {
							if (timerPeriodZZ) {
								clearTimeout(timerPeriodZZ)
							}
							timerPeriodZZ = setTimeout(() => {
								this.getAreaPeriodKpi(AreaId, name)
							}, this.$store.state.PeriodTime)
						} else if (name == '手工线') {
							if (timerPeriodSG) {
								clearTimeout(timerPeriodSG)
							}
							timerPeriodSG = setTimeout(() => {
								this.getAreaPeriodKpi(AreaId, name)
							}, this.$store.state.PeriodTime)
						} else if (name == '开关') {
							if (timerPeriodKG) {
								clearTimeout(timerPeriodKG)
							}
							timerPeriodKG = setTimeout(() => {
								this.getAreaPeriodKpi(AreaId, name)
							}, this.$store.state.PeriodTime)
						}
						if (res.data.status == 200) {
							let result = res.data.data == 'null' ? [] : JSON.parse(res.data
								.data)
							if (name == "组装") {
								let todayData = result.find(a => {
									return a.StatsDate == this.$moment().format("YYYY-MM-DD")
								})
								if (todayData) {
									this.ActualNum = todayData.GoodQty
								} else {
									this.ActualNum = 0
								}
							}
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
							let dataY_QualityRate = []
							dataX.forEach(item0 => {
								dataX1.push(this.$moment(item0).format("MM/DD"))
								let obj = result.find(a => {
									return this.$moment(a.StatsDate).format(
											"YYYY-MM-DD") ==
										item0
								})
								if (obj) {
									dataY_QualityRate.push(parseFloat((obj.QualityRate)))
								} else {
									dataY_QualityRate.push(0)
								}
							})

							this.getOutputData(dataX1, dataY_QualityRate, name)
						}
					})
				})

			},

			//产量趋势
			getOutputData(arrX, arrY, name) {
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
				if (name == '冲压') {
					this.charts.output.setOption({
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
				} else if (name == '五金') {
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
				} else if (name == '注塑') {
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
				} else if (name == '组装') {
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
				} else if (name == '手工线') {
					this.charts.SGOee.setOption({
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
				} else if (name == '开关') {
					this.charts.KGOee.setOption({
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
				}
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


				let options = {

					grid: {
						top: '2%',
						left: '1%',
						right: '2%',
						bottom: '20%',
						containLabel: true
					},
					legend: {
						left: "center",
						bottom: 10,
						textStyle: {
							fontSize: 16,
							color: this.$store.state.getTextColor
						}
					},
					animation: false,

					xAxis: [{
							type: 'category',
							axisTick: {
								alignWithLabel: true
							},
							axisLine: {
								onZero: false,
								lineStyle: {
									color: this.$store.state.getTextColor
								}
							},
							axisPointer: {
								label: {
									formatter: function(params) {
										return (
											'Precipitation  ' +
											params.value +
											(params.seriesData.length ? '：' + params.seriesData[0].data :
												'')
										);
									}
								}
							},
							// prettier-ignore
							data: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00'],
							axisLabel: {
								fontSize: this.$store.state.xAxisLabelSize
							}
						},
						{
							type: 'category',
							axisTick: {
								alignWithLabel: true
							},
							axisLine: {
								onZero: false,
								lineStyle: {
									color: this.$store.state.getTextColor
								}
							},
							axisLabel: {
								fontSize: this.$store.state.xAxisLabelSize
							},
							axisPointer: {
								label: {
									formatter: function(params) {
										return (
											'Precipitation  ' +
											params.value +
											(params.seriesData.length ? '：' + params.seriesData[0].data :
												'')
										);
									}
								}
							},
							// prettier-ignore
							data: ['20:00', '22:00', '00:00', '02:00', '04:00', '06:00', '08:00']
						},
					],
					yAxis: [{
						type: 'value',
						splitLine: this.getSplitLine(),
						axisLabel: {
							color: this.$store.state.getTextColor,
							fontSize: this.$store.state.yAxisLabelSize
						}
					}],
					series: [{
							name: 'Previous Shift',
							type: 'line',
							xAxisIndex: 1,
							smooth: false,
							itemStyle: {
								color: 'rgba(255, 198, 24, 1.0)'
							},
							emphasis: {
								focus: 'series'
							},
							data: [
								0, 0, 0, 0, 0, 0, 0
							]
						},
						{
							name: 'Current Shift',
							type: 'line',
							itemStyle: {
								color: 'rgba(12, 231, 255, 1.0)'
							},
							smooth: false,
							emphasis: {
								focus: 'series'
							},
							data: [
								233.9, 235.9, 11.1, 231.7, 248.3, 248.3, 248.3
							]
						}
					]
				}
				if (this.charts.goodRate) {
					this.charts.goodRate.setOption(options)
					return
				}
				chartNodeGoodRate.init(echarts, chart => {
					chart.setOption(options)
					this.charts.goodRate = chart;
				})


			},
			initOutputChart(dataX, dataY) {
				// let dataY1 = [350, 360, 300, 380, 340, 350, 400]
				let dataY1 = [0, 0, 0, 0, 0, 0, 0]
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
				let dateArr = this.$getDaysBetween(start, end)
				let arrX = []
				dateArr.forEach(item => {
					arrX.push(moment(item).format("MM/DD"))
				})
				dataX = arrX
				let option = {
					grid: this.getCommonGrid(),
					animation: false,
					xAxis: {
						type: 'category',
						data: dataX,
						axisLabel: {
							color: this.$store.state.getTextColor,
							fontSize: this.$store.state.xAxisLabelSize
						}
					},
					yAxis: {
						type: 'value',
						axisLabel: {
							color: this.$store.state.getTextColor,
							fontSize: this.$store.state.yAxisLabelSize,
							formatter: '{value}%'
						},
						splitLine: false
					},
					series: [{
							// data: [800, 800, 800, 800, 800, 800, 800],
							data: [0, 0, 0, 0, 0, 0, 0],
							type: 'bar',
							barWidth: '45%',
							barGap: '-100%', // 调整柱形间的距离
							itemStyle: {
								color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store.state
									.barBackLight,
								borderRadius: 0
							},
							z: 1
						},
						{
							data: dataY1,
							type: 'bar',
							barWidth: '45%',

							itemStyle: {
								color: function(params) {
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
								},
								// color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
								// 		offset: 0,
								// 		color: '#B98BFF'
								// 	},
								// 	{
								// 		offset: 1,
								// 		color: '#9798FF'
								// 	} // 底部颜色（
								// ]),
								borderRadius: 0
							},
							label: {
								color:this.$store.state.getTextColor,
								show: true, // 开启数值显示
								position: 'top',
								distance: 8,
								formatter: function(params) {
									// params.value 是当前柱子的原始数值
									// Number() 确保它是数字类型，toFixed(2) 强制保留两位小数
									if (params.value > 0) {
										return parseFloat(Number(params.value).toFixed(2)) + '%'
										// return doc.$safeFormatNumber(params.value,0)
									} else {
										return ''
									}
								}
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
								color: function(params) {
									let val = params.value;
									// 根据数值大小返回不同颜色
									if (val >= 95) {
										return "#00d400"
									} else if (val >= 85) {
										return '#f9ea11'
									} else {
										return '#ff4c05'
									}
								}
							},
						},
					]
				}
				//冲压良率趋势
				const chartNodeOutput = this.getChartRef('outputChart');
				if (!chartNodeOutput || !chartNodeOutput.init) return;
				chartNodeOutput.init(echarts, chart => {
					chart.setOption(option);
					this.charts.output = chart;
					// this.getOutputData()
				});
				//五金加工良率趋势
				const chartNodeTimeOee = this.getChartRef('timeOeeChart');
				if (!chartNodeTimeOee || !chartNodeTimeOee.init) return;
				chartNodeTimeOee.init(echarts, chart => {
					chart.setOption(option);
					this.charts.timeOee = chart;
					// this.getTimeOeeData()
				});
				//注塑良率趋势
				const chartNodePerformance = this.getChartRef('performanceChart');
				if (!chartNodePerformance || !chartNodePerformance.init) return;
				chartNodePerformance.init(echarts, chart => {
					chart.setOption(option);
					this.charts.performanceOee = chart;
					// this.getPerformanceOeeData()
				});
				//组装良率趋势
				const chartNodeZz = this.getChartRef('ZzChart');
				if (!chartNodeZz || !chartNodeZz.init) return;
				chartNodeZz.init(echarts, chart => {
					chart.setOption(option);
					this.charts.ZzOee = chart;
					// this.getZzOeeData()
				});
				//手工线良率趋势
				const chartNodeSG = this.getChartRef('SGChart');
				if (!chartNodeSG || !chartNodeSG.init) return;
				chartNodeSG.init(echarts, chart => {
					chart.setOption(option);
					this.charts.SGOee = chart;
				});
				//开关良率趋势
				const chartNodeKG = this.getChartRef('KGChart');
				if (!chartNodeKG || !chartNodeKG.init) return;
				chartNodeKG.init(echarts, chart => {
					chart.setOption(option);
					this.charts.KGOee = chart;
				});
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
			// 			if (res.data.status == 200) {
			// 				let result0 = JSON.parse(res.data.data)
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
				let dateArr = this.$getDaysBetween(start, end)
				// let url = "/api/PerfAnalysis/getEqOeeStatistic?beginDateTime=" + start + "&endDateTime=" +
				// 	end + "&eqId=0"
				// this.$http
				// 	.post(url)
				// 	.then(res => {
				// 		if (res.data.status == 200) {
				// 			let result0 = JSON.parse(res.data.data)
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
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
				let dateArr = this.$getDaysBetween(start, end)
				// let url = "/api/PerfAnalysis/getEqOeeStatistic?beginDateTime=" + start + "&endDateTime=" +
				// 	end + "&eqId=0"
				// this.$http
				// 	.post(url)
				// 	.then(res => {
				// 		if (res.data.status == 200) {
				// 			let result0 = JSON.parse(res.data.data)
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
			initQualityChart() {
				const chartNode = this.getChartRef('qualityChart');
				if (!chartNode || !chartNode.init) return;
				let maxY = 0
				let data0 = [{
					name: "端子脚卡料",
					ProductSpc: "ODFBS10-6YE",
					num: 24
				}, {
					name: "本体划伤",
					ProductSpc: "ODFBS10-6BU",
					num: 22
				}, {
					name: "压螺丝故障",
					ProductSpc: "BS01-A20K13R-A00",
					num: 18
				}, {
					name: "夹片打坏",
					ProductSpc: "BS01-A20K12R",
					num: 15
				}, {
					name: "螺丝卡料",
					ProductSpc: "BS01-20LM18-B00",
					num: 10
				}]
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
					let percent = total == 0 ? 0 : parseFloat(((dataPercent[index] / total) * 100).toFixed(0))
					let percent1 = total == 0 ? 0 : parseFloat(((dataPercent[index] / total) * 100).toFixed(2))
					let percent2 = total == 0 ? 0 : parseFloat(((item.num / total) * 100).toFixed(2))
					this.$set(item, 'percent1', percent1)
					this.$set(item, 'percent2', percent2)
					dataY2.push(percent)
				})
				this.topList = data0
				let options = {
					animation: false,
					grid: {
						top: '20%',
						left: '5%',
						right: '12%',
						bottom: '2%',
						containLabel: true
					},
					xAxis: [{
						type: 'category',
						axisLabel: {
							color: this.$store.state.getTextColor,
							margin: 20,
							fontSize: this.$store.state.xAxisLabelSize,
							rotate: 15, // 设置标签旋转45度
							formatter: function(value, index) {
								// 将原文本按照 '-' 拆分，然后用 '\n' 重新拼接
								return value +'\n'+ data0[index].ProductSpc
							}
						},
						data: dataX,

					}],
					yAxis: [{
							type: 'value', //百分比，折线图
							name: '',
							position: 'right',
							alignTicks: true,
							offset: 80,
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
							type: 'value', //柱状图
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
								formatter: function(value) {
									// 核心逻辑：如果除以 1 没有余数（是整数），就显示；否则不显示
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
							position: 'top'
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
						data: dataY2 //百分比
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
							borderColor: '#666', // 边框颜色
							borderWidth: 1, // 边框宽度,
							color: function(params) {
								return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
										offset: 0,
										color: colorList1[params.dataIndex]
									}, // 顶部颜色
									{
										offset: 1,
										color: colorList2[params.dataIndex]
									} // 底部颜色（
								])
							},
							borderRadius: [1, 1, 1, 1]
						},
						data: dataY1 //数量
					}, ]
				}
				if (this.charts.quality) {
					this.charts.quality.setOption(options)
					return
				}
				chartNode.init(echarts, chart => {
					chart.setOption(options)
					this.charts.quality = chart;
				})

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
		height: 30px;
	}

	.table-col-value {
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
<style lang="less">
	// 深色模式
	.screen-wrapper-1 {
		.list-item {
			background-color: #47476b;
		}

	}
</style>