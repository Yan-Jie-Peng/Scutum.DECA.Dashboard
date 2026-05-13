<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view class="dashboard-container" :style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board boardName="plan"></header-board>
			<view class="main-content" style="flex: 0.4;">
					<view class='chart-icon' style="left: -75%;">
						<image :src="chartIcon" style="width:100%;height:4px;"></image>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0; ">
						<view class="kpi-title">今日在制工单数</view>
						<view :class="['kpi-value' ]" style="margin-top: 12px;height: auto;text-align: center;font-size: 75px;">
							30
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0;">
						<view class="kpi-title">已完工单数</view>
						<view :class="['kpi-value' ]" style="margin-top: 12px;height: auto;text-align: center;font-size: 75px;">
							20
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0;">
						<view class="kpi-title">未完工单数</view>
						<view :class="['kpi-value' ]" style="margin-top: 12px;height: auto;text-align: center;font-size: 75px;">
							10
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0;">
						<view class="kpi-title">达标率</view>
						<view class="chart-content" style="padding: 0;">
							<l-echart ref="timeState"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin:0 15px 0 15px;">
						<view class="kpi-title">结案率</view>
						<view class="chart-content" style="padding: 0;">
							<l-echart ref="performanceState"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin:0 15px 0 0px;">
						<view class="kpi-title">直通率</view>
						<view class="chart-content" style="padding: 0;">
							<l-echart ref="chartOee"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0;">
						<view class="kpi-title">稼动率</view>
						<view class="chart-content" style="padding: 0;">
							<l-echart ref="chartOee"></l-echart>
						</view>
					</view>
			</view>

			<view class="footer-devices">
				<!-- 	<view class="device-card" v-for="(device, index) in displayList" :key="index"
					style="padding-top: 54px;">
					
				</view>
				<view class='loading-text' v-show='displayList.length==0&&loadingDevice'>加载中...</view> -->
					<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0px;">
						<view class="kpi-title">生产监控
						</view>
						<view class="table-out" style="padding-top: 0;height: calc(100% - 50px);overflow: hidden;">
							<view class='table-head'>
								<view class='table-col' style="flex:1">销售订单号</view>
								<view class='table-col' style="flex:1">交货日期</view>
								<view class='table-col' style="flex:1">下单日期</view>
								<view class='table-col' style="flex:2">产品名称</view>
								<view class='table-col' style="flex:2">产品规格</view>
								<view class='table-col' style="flex:1">订单数量</view>
								<view class='table-col' style="flex:1">已派单数量</view>
								<view class='table-col' style="flex:1">完工数量</view>
								<view class='table-col' style="flex:1">预计完成时间</view>
							</view>
							<view class="table-body" v-show="displayList.length>0">
								<view class="table-row" v-for="item,index in displayList" :key="index">
									<view class="table-col" style="flex:1">{{item.SalesNo}}</view>
									<view class="table-col" style="flex:1">{{item.DeliveryData}}</view>
									<view class="table-col" style="flex:1">{{item.OrderData}}</view>
									<view class="table-col" style="flex:2">{{item.ProductName}}</view>
									<view class="table-col" style="flex:2">{{item.ProductSpc}}</view>
									<view class="table-col" style="flex:1">{{item.Quantity}}</view>
									<view class="table-col" style="flex:1">{{item.Quantity1}}</view>
									<view class="table-col" style="flex:1">{{item.Quantity2}}</view>
									<view class="table-col" style="flex:1">{{item.EndTime}}</view>
								</view>
							</view>
						</view>
						</view>
			
			</view>
			<view class="footer-devices" style="flex:0.7;margin-top:15px">
			<view class="chart-row">
				<view class="chart-box">
					<view class='chart-icon'>
						<image :src="chartIcon" style="width:100%;height:4px;"></image>
					</view>
					<view class="chart-header">
						<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i> 产量趋势</text>
			
					</view>
					<view class="chart-content">
						<l-echart ref="oeeChart"></l-echart>
					</view>
				</view>
			
				<view class="chart-box">
					<view class='chart-icon'>
						<image :src="chartIcon" style="width:100%;height:4px;"></image>
					</view>
					<view class="chart-header">
						<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>结案率&直通率趋势</text>
			
					</view>
					<view class="chart-content">
						<l-echart ref="energyChart"></l-echart>
					</view>
				</view>
			
				<view class="chart-box">
					<view class='chart-icon'>
						<image :src="chartIcon" style="width:100%;height:4px;"></image>
					</view>
					<view class="chart-header">
						<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>今日不良TOP</text>
			
					</view>
					<view class="chart-content sort-item-container">
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num '>1</view>
							<view class='sort-name'>产品1</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 90%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>2</view>
							<view class='sort-name'>产品2</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 80%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>3</view>
							<view class='sort-name'>产品3</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 75%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>4</view>
							<view class='sort-name'>产品4</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 65%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>5</view>
							<view class='sort-name'>产品5</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 55%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>6</view>
							<view class='sort-name'>产品6</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 45%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>7</view>
							<view class='sort-name'>产品7</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 35%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>8</view>
							<view class='sort-name'>产品8</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 25%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>9</view>
							<view class='sort-name'>产品9</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 15%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
						<view class='sort-item' style="height: 10%;">
							<view class='sort-num sort-num'>10</view>
							<view class='sort-name'>产品10</view>
							<view class='sort-line'>
								<view class='sort-line-in' style="width: 10%;"></view>
							</view>
							<view class='sort-info'>达成率：90%，准时率：90%</view>
						</view>
					</view>
				</view>
			</view>
			</view>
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
				currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2, //1 深色 ；2 浅色
			};
		},
		computed: {
			displayList() {
				// const len = this.deviceList.length;
				// // 1. 如果长度小于等于3，直接返回全部
				// if (len <= 3) {
				// 	return this.deviceList;
				// }

				// // 2. 如果超过3个，利用取模运算实现循环读取
				// const result = [];
				// for (let i = 0; i < 3; i++) {
				// 	const targetIndex = (this.startIndex + i) % len;
				// 	result.push(this.deviceList[targetIndex]);
				// }
				return this.deviceList;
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
			updateSkin() {
				this.charts.oee.setOption(optionLine1())
				this.charts.energy.setOption(optionLine2())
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
			initAllCharts() {
				this.initOEEChart([], [])
				this.initTopChart()
				this.initEnergyChart();
				this.getDevices(1)
				// this.getWorkerOrder()
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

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
			},
			getDevices(n) {
				this.deviceList = [{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName:"多功能插排",
					ProductSpc:"白色，3个五孔，2个两孔",
					Quantity:200,
					Quantity1:100,
					Quantity2:150,
					EndTime:"2026-04-25"
				}]
				// if (timerDevice) {
				// 	clearTimeout(timerDevice)
				// }
				// timerDevice = setTimeout(() => {
				// 	this.getDevices()
				// }, durationTime0)
				// this.$http.post("/api/FactoryModel/GetAreaList", "{}").then(res => {
				// 	if (res.data.status == 200) {
				// 		let result = JSON.parse(res.data.data).Collection
				// 		if (result.length > 0) {
				// 			let areaId = result[0].AreaId
				// 			let url = "/Api/FactoryModel/GetWorkCenterSummaryByAreaId?areaId=" + areaId
				// 			this.$http.post(url).then(res1 => {
				// 				this.loadingDevice = false
				// 				if (res1.data.status == 200) {
				// 					let result1 = JSON.parse(res1.data.data)
				// 					this.deviceList = result1
				// 					if (n == 1) {
				// 						this.startRolling();
				// 					}
				// 				}
				// 			}).catch(e => {
				// 				this.loadingDevice = false
				// 			})
				// 		}
				// 	}
				// })
			},

			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
			},
			// 【调整】压缩图表留白，把 bottom 和 left 压紧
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
			
			initTopChart() {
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
						center: ["50%", "70%"],
						axisTick: {
							show: true,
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
							distance: -2,
							textStyle: {
								fontSize: 11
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
								width: 3,
								shadowBlur: 0,
								color: [
									[0.33, "#ff73ca"],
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
								color: '#ff73ca' // 十六进制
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
								color: '#ff73ca',
								fontSize: 18,
								fontWeight: 'bold',
							},
						},
						data: [{
							value: 60,
							name: ""
						}],
					}]
				}
				//时间开动率 
				const chartNodeTimeState = this.getChartRef('timeState');
				if (!chartNodeTimeState || !chartNodeTimeState.init) return;
				let optionsTimeState = JSON.parse(JSON.stringify(options))
				optionsTimeState.series[0].axisLine.lineStyle.color = [
					[0.72, "#ff73ca"],
					[0.85, "#ffd23e"],//黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsTimeState.series[0].data[0].value=80//值
				optionsTimeState.series[0].detail.textStyle.color='#e7be38'//字颜色
				optionsTimeState.series[0].axisLabel.formatter=function(v) {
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
				if (this.charts.timeState) {
					this.charts.timeState.setOption(optionsTimeState)
					return
				}
				chartNodeTimeState.init(echarts, chart => {
					chart.setOption(optionsTimeState)
					this.charts.timeState = chart;
				})
				//性能开动率 
				const chartNodePerformance = this.getChartRef('performanceState');
				if (!chartNodePerformance || !chartNodePerformance.init) return;
				let optionsPerformance = JSON.parse(JSON.stringify(options))
				optionsPerformance.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff73ca"],
					[0.92, "#ffd23e"],//黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsPerformance.series[0].data[0].value=92//值
				optionsPerformance.series[0].detail.textStyle.color='#07a16e'//字颜色
				optionsPerformance.series[0].axisLabel.formatter=function(v) {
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
				if (this.charts.performanceState) {
					this.charts.performanceState.setOption(optionsPerformance)
					return
				}
				chartNodePerformance.init(echarts, chart => {
					chart.setOption(optionsPerformance)
					this.charts.performanceState = chart;
				})
				//稼动率
				const chartNode = this.getChartRef('chartOee');
				if (!chartNode || !chartNode.init) return;
				let optionsOee = JSON.parse(JSON.stringify(options))
				optionsOee.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff73ca"],
					[0.93, "#ffd23e"],//黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsOee.series[0].data[0].value=94//值
				optionsOee.series[0].detail.textStyle.color='#07a16e'//字颜色
				optionsOee.series[0].axisLabel.formatter=function(v) {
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
					this.charts.chartOee.setOption(optionsOee)
					return
				}
				chartNode.init(echarts, chart => {
					chart.setOption(optionsOee)
					this.charts.chartOee = chart;
				})
			},
			initOEEChart(dataX, dataY) {
				const chartNode = this.getChartRef('oeeChart');
				if (!chartNode || !chartNode.init) return;
				let optionLine = optionLine1()
				optionLine.yAxis.axisLabel.formatter = '{value}%'
				optionLine.yAxis.max = 100
				chartNode.init(echarts, chart => {
					chart.setOption(optionLine);
					this.charts.oee = chart;
					this.getOeeData()
				});
			},
			initEnergyChart() {
				let start = moment().add(-6, 'days').format("YYYY-MM-DD")
				let end = moment().format("YYYY-MM-DD")
				let dateArr = this.$getDaysBetween(start, end)
				let arrX = []
				dateArr.forEach(item => {
					arrX.push(moment(item).format("MM/DD"))

				})
				const chartNode = this.getChartRef('energyChart');
				if (!chartNode || !chartNode.init) return;
				let optionLine = optionLine2()
				
				optionLine.yAxis.axisLabel.formatter = '{value}%'
				optionLine.xAxis.data = arrX
				optionLine.series[0].data = [80, 85, 72, 80, 88, 96, 90]
				chartNode.init(echarts, chart => {
					chart.setOption(optionLine)
					this.charts.energy = chart;
				});
			},
		}
	};
</script>
<style lang="less">
	@import '@/common/css/skin.less';
</style>