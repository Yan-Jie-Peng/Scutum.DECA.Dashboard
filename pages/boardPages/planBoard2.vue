<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'"
			:style="scaleStyle">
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
					<view :class="['kpi-value' ]"
						style="margin-top: 12px;height: auto;text-align: center;font-size: 75px;">
						{{$safeFormatNumber(todayNum1,0) }}
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0;">
					<view class="kpi-title">已完工单数</view>
					<view :class="['kpi-value' ]"
						style="margin-top: 12px;height: auto;text-align: center;font-size: 75px;">
						{{$safeFormatNumber(todayNum2,0)}}
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 0 0;">
					<view class="kpi-title">未完工单数</view>
					<view :class="['kpi-value' ]"
						style="margin-top: 12px;height: auto;text-align: center;font-size: 75px;">
						{{$safeFormatNumber(todayNum3,0)}}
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
						<l-echart ref="ZtOee"></l-echart>
					</view>
				</view>
				<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0;">
					<view class="kpi-title">设备综合效率</view>
					<view class="chart-content" style="padding: 0;">
						<l-echart ref="chartOee"></l-echart>
					</view>
				</view>
			</view>

			<view class="footer-devices" style="margin-top: 0;">
				<!-- 	<view class="device-card" v-for="(device, index) in displayList" :key="index"
					style="padding-top: 54px;">
					
				</view>
				<view class='loading-text' v-show='displayList.length==0&&loadingDevice'>加载中...</view> -->
				<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0px;">
					<view class="kpi-title monitor-title">
						<text>生产监控</text>
						<view class="roll-progress-wrap" v-show="showRollProgress">
							<view class="roll-progress">
								<view class="roll-progress-fill" :style="{width: rollProgress + '%'}">
									<view class="roll-progress-dot"></view>
								</view>
							</view>
							<text class="roll-countdown">{{ rollRemainSec }}s</text>
						</view>
					</view>
					<view class="table-out" style="padding-top: 0;height: calc(100% - 50px);overflow: hidden;">
						<view class='table-head'>
							<view class='table-col' style="flex:1.5">ERP工单号</view>
							<view class='table-col' style="flex:1.7">产品</view>
							<view class='table-col' style="flex:0.5">状态</view>
							<view class='table-col' style="flex:1.3">部门</view>
							<view class='table-col' style="flex:1">生产中心</view>
							<view class='table-col' style="flex:1.2">预计开始</view>
							<view class='table-col' style="flex:1.2">预计结束</view>
							<view class='table-col' style="flex:1">耗时(H)</view>
							<view class='table-col' style="flex:1">UPH</view>
							<view class='table-col' style="flex:2.2">合格数 / 完工数 / 工单数</view>
							<view class='table-col' style="flex:1">达成率</view>
						</view>
						<view class="table-body" v-show="displayList.length>0">
							<view class="table-row" v-for="item,index in displayList" :key="index">
								<view class="table-col" style="flex:1.5">{{item.MfgOrderNo}}</view>
								<view class="table-col table-col-left" style="flex:1.7;display: block;">{{item.ProductCode}}</view>
								<view class="table-col" style="flex:0.5">
									<text class="status-text" :style="{color: item.statusColor}">{{item.statusName}}</text>
								</view>
								<view class="table-col table-col-left" style="flex:1.3;display: block;">{{item.AreaName}}</view>
								<view class="table-col" style="flex:1;display: block;">{{item.WorkCenterName }}</view>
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
			<view class="footer-devices" style="flex:0.7;margin-top:10px">
				<view class="chart-row">
					<view class="chart-box" style="margin-left: 0;">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i> 产量趋势</text>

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
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>结案率&直通率趋势</text>

						</view>
						<view class="chart-content">
							<l-echart ref="energyChart"></l-echart>
						</view>
					</view>

					<view class="chart-box" style="margin-right: 0;">
						<view class='chart-icon'>
							<image :src="chartIcon" style="width:100%;height:4px;"></image>
						</view>
						<view class="chart-header">
							<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>今日不良TOP</text>

						</view>
						<view class="chart-content">
							<l-echart ref="andonChart"></l-echart>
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
	let timerWorkOrder;
	let timerAllWorkOrder;
	let durationTime0 = 5000;
	let timerDaily;
	let timerPeriod;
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
				progressTimer: null,
				rollStartAt: 0,
				rollProgress: 0,
				showRollProgress: false,
				// 轮播间隔（毫秒）
				intervalDevice: 30 * 1000,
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
				currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2, //1 深色 ；2 浅色
				showSubtitle: false,
				todayNum1: 0,
				todayNum2: 0,
				todayNum3: 0,
				todayNum4: 0,
				AreaList: [],
				AreaId: []
			};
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
			updateSkin() {
				this.charts.energy.setOption(optionLine2())

				this.charts.andon.setOption({

					yAxis: {
						axisLabel: {
							color: this.getTextColor()
						}
					},
					series: [{
						itemStyle: {
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
						label: {
							color: this.getTextColor()
						}
					}]
				})
				this.charts.output.setOption({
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
							color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store
								.state.barBackLight,
							borderRadius: 0
						},
					}, ]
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
				this.initTopChart()
				this.initEnergyChart();
				this.initOutputChart([], []);
				this.initAndonChart();
				this.getArea()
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
								color: this.getTextColor(),
								fontSize: this.$store.state.yAxisLabelSize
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
								color: this.getTextColor(),
								formatter: '{c}%'
							}
						}]
					});
					this.charts.andon = chart;
				});
			},
			initOutputChart(dataX, dataY) {
				let doc=this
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
							color: this.getTextColor(),
							fontSize: this.$store.state.xAxisLabelSize,
						}
					},
					yAxis: {
						type: 'value',
						axisLabel: {
							color: this.getTextColor(),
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
								color: this.currentSkin == 1 ? this.$store.state.barBackDark : this.$store.state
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
								show: true, // 开启数值显示
								position: 'top',
								color: this.$store.state.getTextColor,
								distance: 8,
								  formatter: function (params) {
								          // params.value 是当前柱子的原始数值
								          // Number() 确保它是数字类型，toFixed(2) 强制保留两位小数
								          // return Number(params.value).toFixed(2); 
										  if(params.value>0){
											  return doc.$safeFormatNumber(params.value,0)
										  }else{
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
								color: '#7318FF',
							},
						},
					]
				}
				//产量趋势
				const chartNodeOutput = this.getChartRef('outputChart');
				if (!chartNodeOutput || !chartNodeOutput.init) return;
				chartNodeOutput.init(echarts, chart => {
					chart.setOption(option);
					this.charts.output = chart;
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
							label:{
								color:this.$store.state.getTextColor
							},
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
				if (timerWorkOrder) {
					clearTimeout(timerWorkOrder)
				}
				if (timerAllWorkOrder) {
					clearTimeout(timerAllWorkOrder)
				}
				if (timerDaily) {
					clearTimeout(timerDaily)
				}
				if (timerPeriod) {
					clearTimeout(timerPeriod)
				}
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

			getAreaDailyKpi() {
				Promise.all([this.getTodayKpi(), this.getWeekPeriodKpi()]).then(([result1,
					result3
				]) => {
					if (timerDaily) {
						clearTimeout(timerDaily)
					}
					timerDaily = setTimeout(() => {
						this.getAreaDailyKpi()
					}, this.$store.state.dailyTime)

					this.KpiObj = result1
				})
			},
			//今日
			getTodayKpi() {
				let start = this.$moment().format("YYYY-MM-DD")
				return new Promise(resolve => {
					this.$http.post("/api/PerfAnalysis/GetAreaDailyKpi?statsDateTime=" + start, JSON.stringify(this
						.AreaId)).then(res => {
						if (this.$isApiSuccess(res)) {
							let result = this.$getApiData(res) || {}
							result.AvailabilityRate = result.AvailabilityRate ? result.AvailabilityRate *
								100 : 0
							result.PerformanceRate = result.PerformanceRate ? result.PerformanceRate *
								100 : 0
							result.QualityRate = result.QualityRate ? result.QualityRate * 100 : 0
							result.Oee = result.Oee ? result.Oee * 100 : 0
							result.AttainmentRate = result.AttainmentRate ? result.AttainmentRate * 100 : 0
							result.Ope = result.Ope ? result.Ope * 100 : 0
							// this.todayNum1 = result.RealQty ? parseFloat((result.RealQty).toFixed(0)) : 0
							// this.todayNum2 = result.GoodQty ? parseFloat((result.GoodQty).toFixed(0)) : 0
							// this.todayNum3 = this.todayNum1 - this.todayNum2 >= 0 ? parseFloat((this
							// 	.todayNum1 - this.todayNum2).toFixed(0)) : 0
							this.todayNum4 = result.Uph ? parseFloat((result.Uph).toFixed(1)) : 0
							//达成率 
							let AttainmentRate = result.AttainmentRate && result.AttainmentRate <= 100 ?
								result.AttainmentRate : result.AttainmentRate && result.AttainmentRate >
								100 ? 100 : 0
							this.charts.timeState.setOption({
								series: [{
									data: [{
										value: parseFloat(AttainmentRate.toFixed(
											2))
									}],
								}]
							})
							//设备综合效率
							let OpeRate = result.Ope && result.Ope <= 100 ? result.Ope : result.Ope &&
								result.Ope > 100 ? 100 : 0
							this.charts.chartOee.setOption({
								series: [{
									data: [{
										value: parseFloat(OpeRate.toFixed(
											2))
									}],


								}]
							})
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
						let result = this.$getApiData(res) || []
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
				let start = this.$moment().add(-6, "days").format("YYYY-MM-DD")
				let end = this.$moment().format("YYYY-MM-DD")
				return new Promise(resolve => {
					this.$http.post("/api/PerfAnalysis/GetAreaPeriodKpi?beginDateTime=" + start + "&endDateTime=" +
						end, JSON.stringify(this.AreaId)).then(res => {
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
							let dataY_RealQty = []
							let dataY_PlanQty = []
							dataX.forEach(item0 => {
								dataX1.push(this.$moment(item0).format("MM/DD"))
								let obj = result.find(a => {
									return this.$moment(a.StatsDate).format(
											"YYYY-MM-DD") ==
										item0
								})
								if (obj) {
									dataY_RealQty.push(parseFloat((obj.RealQty)))
									dataY_PlanQty.push(parseFloat((obj.PlanQty)))
								} else {
									dataY_RealQty.push(0)
									dataY_PlanQty.push(0)
								}
							})

							this.getOutputData(dataX1, dataY_RealQty, dataY_PlanQty)

						}
					})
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
						result.sort((a, b) => {
							const areaA = (a.AreaName || a.AreaCode || '').toString()
							const areaB = (b.AreaName || b.AreaCode || '').toString()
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
						if (n == 1) {
							this.startRolling();
						}
					}).catch(() => {
						scheduleNext()
					})
			},
			getAllWorkOrders() {
				if (!this.AreaId || (Array.isArray(this.AreaId) && this.AreaId.length == 0)) {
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
				const scheduleNext = () => {
					if (timerAllWorkOrder) {
						clearTimeout(timerAllWorkOrder)
					}
					timerAllWorkOrder = setTimeout(() => {
						this.getAllWorkOrders()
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
						const result = this.$getApiData(res).Collection || []
						const todayStr = this.$moment().format('YYYY-MM-DD')
						const inToday = (item) => {
							const start = item.PlanStartAt || item.StartDateTime
							const end = item.PlanEndAt || item.EndDateTime
							if (!start || !end) {
								return false
							}
							const startStr = this.$moment(start).format('YYYY-MM-DD')
							const endStr = this.$moment(end).format('YYYY-MM-DD')
							return todayStr >= startStr && todayStr <= endStr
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
						scheduleNext()
					})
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
									[0.66, "#e6be38"],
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
				//达标率 
				const chartNodeTimeState = this.getChartRef('timeState');
				if (!chartNodeTimeState || !chartNodeTimeState.init) return;
				let optionsTimeState = JSON.parse(JSON.stringify(options))
				optionsTimeState.series[0].axisLine.lineStyle.color = [
					[0.72, "#ff4b54"],
					[0.85, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsTimeState.series[0].data[0].value = 0 //值
				// optionsTimeState.series[0].detail.textStyle.color = '#07a16e' //字颜色
				optionsTimeState.series[0].axisLabel.formatter = function(v) {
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
				//结案率
				const chartNodePerformance = this.getChartRef('performanceState');
				if (!chartNodePerformance || !chartNodePerformance.init) return;
				let optionsPerformance = JSON.parse(JSON.stringify(options))
				optionsPerformance.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.92, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsPerformance.series[0].data[0].value = 98 //值
				optionsPerformance.series[0].detail.textStyle.color = '#07a16e' //字颜色
				optionsPerformance.series[0].axisLabel.formatter = function(v) {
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
				//直通率 
				const chartNodeZt = this.getChartRef('ZtOee');
				if (!chartNodeZt || !chartNodeZt.init) return;
				let optionsZtOee = JSON.parse(JSON.stringify(options))
				optionsZtOee.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.93, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsZtOee.series[0].data[0].value = 96 //值
				optionsZtOee.series[0].detail.textStyle.color = '#07a16e' //字颜色
				optionsZtOee.series[0].axisLabel.formatter = function(v) {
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
				if (this.charts.ZtOee) {
					this.charts.ZtOee.setOption(optionsZtOee)
					return
				}
				chartNodeZt.init(echarts, chart => {
					chart.setOption(optionsZtOee)
					this.charts.ZtOee = chart;
				})
				//设备综合效率
				const chartNode = this.getChartRef('chartOee');
				if (!chartNode || !chartNode.init) return;
				let optionsOee = JSON.parse(JSON.stringify(options))
				optionsOee.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.93, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsOee.series[0].data[0].value = 0 //值
				// optionsOee.series[0].detail.textStyle.color = '#07a16e' //字颜色
				optionsOee.series[0].axisLabel.formatter = function(v) {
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

	.monitor-title {
		display: flex;
		align-items: center;
	}

	.roll-progress-wrap {
		display: flex;
		align-items: center;
		margin-left: 20px;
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

	.table-out {
		.table-head {
			height: 48px;
			font-size: 22px;
		}

		.table-row {
			font-size: 22px;
			line-height: 56px;
		}
	}

	.status-text {
		font-size: 20px;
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
		line-height: 1.25;
		white-space: normal;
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
		font-size: 15px;
		line-height: 22px;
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