<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view class="dashboard-container" :style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board boardName="quality"></header-board>
			<view class="main-content" style="flex: 1;">
				<view class="right-panel">
					<view style="height: 60%;display: flex;">
						<view class="left-panel" style="width: 300px;">
							<view class='chart-icon' style="left: -75%;">
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="kpi-card">
								<view class="kpi-title">累计检验次数</view>
								<view :class="['kpi-value' ]">
									3000
									<text :class="['trend','up']">
										2.8%
										<image :src="green0Icon" style="width:8px;height:12px;margin-left: 3px;">
										</image>
										<!-- <image :src="red0Icon" v-else style="width:8px;height:12px;margin-left: 3px"></image> -->
									</text>
								</view>
								<view class="kpi-target"><text>本周平均: </text> 2000</view>
							</view>
							<view class="kpi-card">
								<view class="kpi-title">良品率</view>
								<view :class="['kpi-value']">
									90%
									<text :class="['trend','down']">
										2%
										<!-- 	<image :src="green0Icon" v-if="kpi.trendDirection === 'up'"
											style="width:8px;height:12px;margin-left: 3px;"></image> -->
										<image :src="red0Icon" style="width:8px;height:12px;margin-left: 3px"></image>
									</text>
								</view>
								<view class="kpi-target"><text>本周平均: </text> 90%</view>
							</view>
							<view class="kpi-card">
								<view class="kpi-title">一次合格率</view>
								<view :class="['kpi-value']">
									92%
									<text :class="['trend','down']">
										2%
										<!-- 	<image :src="green0Icon" v-if="kpi.trendDirection === 'up'"
											style="width:8px;height:12px;margin-left: 3px;"></image> -->
										<image :src="red0Icon" style="width:8px;height:12px;margin-left: 3px"></image>
									</text>
								</view>
								<view class="kpi-target"><text>本周平均: </text> 92%</view>
							</view>
							<view class="kpi-card">
								<view class="kpi-title">直通率</view>
								<view :class="['kpi-value']">
									91.5%
									<text :class="['trend','up']">
										2%
										<image :src="green0Icon" style="width:8px;height:12px;margin-left: 3px;">
										</image>
										<!-- <image :src="red0Icon" style="width:8px;height:12px;margin-left: 3px"></image> -->
									</text>
								</view>
								<view class="kpi-target"><text>本周平均: </text> 92%</view>
							</view>
						</view>
						<view class="right-panel">
							<view class="chart-box" style="padding-right: 6px;">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-content">
									<l-echart ref="qualityChart"></l-echart>
								</view>
							</view>
						</view>

					</view>
					<view class="footer-devices"
						style="height: 40%;margin-top: 12px;padding-left: 0;padding-right: 6px;">
						<view class="chart-row">
							<view class="chart-box">
								<view class='chart-icon'>
									<image :src="chartIcon" style="width:100%;height:4px;"></image>
								</view>
								<view class="chart-header">
									<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i> 良品率趋势</text>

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
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>一次合格率趋势</text>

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
									<text class="title"><i class="scutumfont scutum-zhuzhuangtu"></i>直通率趋势</text>

								</view>

								<view class="chart-content">
									<l-echart ref="oeeChart1"></l-echart>
								</view>
							</view>

						</view>
					</view>

				</view>

				<view class="left-panel" style="width: 350px;">
					<view class="kpi-card">
						<view class="kpi-title">待办与完成</view>
						<view :class="['kpi-value']">
							<view class='state-block-container'>
								<view class="state-block-item state-block-item-orange">
									<view class="state-block-num">5</view>
									<view>待检项</view>
								</view>
								<view class="state-block-item state-block-item-green1">
									<view class="state-block-num">30</view>
									<view>已检项</view>
								</view>
							</view>
							<view class='list-container'>
								<view class='list-item'>
									<view class='list-type'>首件检</view>
									<view class='list-no'>WO201604041001</view>
									<view class='list-text'>多功能插排 / A001</view>
									<view class='list-text'>
										<text>注塑车间 / 1#</text>
										<text class='list-result list-result-green'>合格</text>
									</view>
									<view class='list-text'>
										<text>2026/04/10 13:10</text>
										<text>管理员</text>
									</view>
								</view>
								<view class='list-item'>
									<view class='list-type'>首件检</view>
									<view class='list-no'>WO201604041001</view>
									<view class='list-text'>多功能插排 / A001</view>
									<view class='list-text'>
										<text>注塑车间 / 1#</text>
										<text class='list-result list-result-green'>合格</text>
									</view>
									<view class='list-text'>
										<text>2026/04/10 13:10</text>
										<text>管理员</text>
									</view>
								</view>
								<view class='list-item'>
									<view class='list-type'>巡检</view>
									<view class='list-no'>WO201604041001</view>
									<view class='list-text'>多功能插排 / A001</view>
									<view class='list-text'>
										<text>注塑车间 / 1#</text>
										<text class='list-result list-result-green'>合格</text>
									</view>
									<view class='list-text'>
										<text>2026/04/10 13:10</text>
										<text>管理员</text>
									</view>
								</view>
								<view class='list-item'>
									<view class='list-type'>巡检</view>
									<view class='list-no'>WO201604041001</view>
									<view class='list-text'>多功能插排 / A001</view>
									<view class='list-text'>
										<text>注塑车间 / 1#</text>
										<text class='list-result list-result-green'>合格</text>
									</view>
									<view class='list-text'>
										<text>2026/04/10 13:10</text>
										<text>管理员</text>
									</view>
								</view>
								<view class='list-item'>
									<view class='list-type'>末件检</view>
									<view class='list-no'>WO201604041001</view>
									<view class='list-text'>多功能插排 / A001</view>
									<view class='list-text'>
										<text>注塑车间 / 1#</text>
										<text class='list-result list-result-red'>不合格</text>
									</view>
									<view class='list-text'>
										<text>2026/04/10 13:10</text>
										<text>管理员</text>
									</view>
								</view>
								<view class='list-item'>
									<view class='list-type'>末件检</view>
									<view class='list-no'>WO201604041001</view>
									<view class='list-text'>多功能插排 / A001</view>
									<view class='list-text'>
										<text>注塑车间 / 1#</text>
										<text class='list-result list-result-red'>不合格</text>
									</view>
									<view class='list-text'>
										<text>2026/04/10 13:10</text>
										<text>管理员</text>
									</view>
								</view>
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
	let timerOee1;
	let timerAlarm;
	let durationTime0 = 5000;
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
		},
		beforeDestroy() {
			uni.offWindowResize(this.reRenderScaleAndCharts);
			Object.values(this.charts).forEach(chart => chart && chart.dispose());
		},
		methods: {
			updateSkin() {
				this.charts.oee.setOption(optionLine1())
				this.charts.oee1.setOption(optionLine1())
				this.charts.energy.setOption(optionLine2())
				this.initQualityChart()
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
				this.initOEEChart1([], [])
				this.initEnergyChart();
				this.initQualityChart()
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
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
			initOEEChart1(dataX, dataY) {
				const chartNode = this.getChartRef('oeeChart1');
				if (!chartNode || !chartNode.init) return;
				let optionLine = optionLine1()
				optionLine.yAxis.axisLabel.formatter = '{value}%'
				optionLine.yAxis.max = 100
				chartNode.init(echarts, chart => {
					chart.setOption(optionLine);
					this.charts.oee1 = chart;
					this.getOeeData1()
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
				optionLine.xAxis.data = arrX
				optionLine.yAxis.axisLabel.formatter = '{value}%'
				optionLine.yAxis.max = 100
				optionLine.series[0].data = [80, 85, 72, 80, 88, 96, 90]
				chartNode.init(echarts, chart => {
					chart.setOption(optionLine)
					this.charts.energy = chart;
				});
			},
			initQualityChart() {
				const chartNode = this.getChartRef('qualityChart');
				if (!chartNode || !chartNode.init) return;
				let maxY = 0
				let data0 = [{
					name: "不良A",
					num: 50
				}, {
					name: "不良B",
					num: 49
				}, {
					name: "不良C",
					num: 40
				}, {
					name: "不良D",
					num: 35
				}, {
					name: "不良E",
					num: 30
				}, {
					name: "不良F",
					num: 20
				}, {
					name: "不良G",
					num: 13
				}, {
					name: "不良H",
					num: 10
				}, {
					name: "不良I",
					num: 5
				}, {
					name: "不良J",
					num: 2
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
				data0.forEach((item, index) => {
					let percent = total == 0 ? 0 : parseFloat(((dataPercent[index] / total) * 100).toFixed(0))
					dataY2.push(percent)
				})
				let options = {
					animation: false,
					grid: {
						top: '20%',
						left: '5%',
						right: '12%',
						bottom: '10%',
						containLabel: true
					},
					xAxis: [{
						type: 'category',
						axisLabel: {
							color: this.$store.state.getTextColor,
							margin: 20,
							rotate: 45 // 设置标签旋转45度
						},
						data: dataX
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
								formatter: '{value}%'
							}
						},
						{
							type: 'value', //柱状图
							name: '数量',
							max: 1.5*maxY,
							min:0,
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
								formatter: '{value}'
							}
						}
					],
					series: [{
						name: '',
						type: 'line',
						yAxisIndex: 0,
						label: {
							show: true,
							fontSize: 17,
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
							color: '#000',
							fontSize: 17,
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
</style>
<style lang="less">
	// 深色模式
	.screen-wrapper-1 {
		.list-item {
			background-color: #47476b;
		}
	}
</style>