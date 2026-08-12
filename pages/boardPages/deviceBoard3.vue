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
				<view class="right-panel " style="margin-right: 0px;">
					<view v-if="!isZiDongDevice" class="main-content" style="flex: 1;padding: 0;">
						<view class="kpi-card" style="justify-content: flex-start;margin:0 0 15px 0;">
							<view class="kpi-title">工单完工入库率</view>
							<view class="chart-content">
								<l-echart ref="timeState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin:0 15px 15px 15px;">
							<view class="kpi-title">性能效率</view>
							<view class="chart-content">
								<l-echart ref="performanceState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;">
							<view class="kpi-title">设备综合效率</view>
							<view class="chart-content">
								<l-echart ref="chartOee"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 15px 15px; ">
							<view class="kpi-title">平均故障间隔时间(MTBF)</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;"
								:style="{color: getColorMtbf(KpiObj.Mtbf)}">
								{{KpiObj.Mtbf?  $safeFormatNumber(KpiObj.Mtbf,0):0}}
								<text :class="['trend',KpiObj.MtbfTrendColor]">
									{{KpiObj.MtbfTrendValue}}%
									<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.MtbfTrendColor=='green'"></i>
									<i class="scutumfont scutum-xiangxia4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text>
								<text :style="{color: getColorMtbf(KpiObj.MtbfAvg)}">{{KpiObj.MtbfAvg}}</text>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin: 0 0 15px 0;">
							<view class="kpi-title">平均修复时间(MTTR)</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;"
								:style="{color: getColorMttr(KpiObj.Mttr)}">
								{{KpiObj.Mttr? $safeFormatNumber(KpiObj.Mttr,0):0}}
								<text :class="['trend',KpiObj.MttrTrendColor]">
									{{KpiObj.MttrTrendValue}}%
									<i class="scutumfont scutum-xiangxia4" v-if="KpiObj.MttrTrendColor=='green'"></i>
									<i class="scutumfont scutum-xiangshang4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text>
								<text :style="{color: getColorMttr(KpiObj.MttrAvg)}">{{KpiObj.MttrAvg}}</text>
							</view>
						</view>
					</view>
					<view class="footer-devices" :style="{ flex: isZiDongDevice ? 1 : 4, padding: 0 }">
						<DeviceMonitorHost
							:area-code="AreaCode"
							:board-name="boardName"
							:device-list="deviceList"
							:state-counts="stateCounts"
						/>
					</view>

				</view>

			<!-- 	<view class="left-panel" style="width: 420px;">

					<view class="kpi-card">
						<view class="kpi-title">设备报警分布</view>
						<view class="chart-content">
							<l-echart ref="deviceAlarmChart"></l-echart>
						</view>

					</view>
					<view class="kpi-card" style="flex:2;margin-bottom: 0;">
						<view class="kpi-title">设备报警分布</view>
						<view class="table-out">
							<view class='table-head'>
								<view class='table-col' style="flex:1">设备</view>
								<view class='table-col' style="flex:1">警告</view>
								<view class='table-col' style="flex:1">时间</view>
							</view>
							<view class="table-body" v-show="list1.length>0">
								<view class="table-row" v-for="item,index in list1" :key="index">
									<view class="table-col" style="flex:1">#10</view>
									<view class="table-col" style="flex:1">料管温度过高</view>
									<view class="table-col" style="flex:1">2026/05/01 10:00:00</view>
								</view>
							</view>
						</view>
					</view>

				</view> -->
			</view>
			<view class="footer-devices" style="flex:0"></view>
			<swiperNotice @visibleSubtitle="setVisibleSubtitle"></swiperNotice>
		</view>
	</view>
</template>

<script>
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
	import DeviceMonitorHost from "@/components/deviceMonitor/DeviceMonitorHost.vue"
	export default {
		name: 'Dashboard',
		components: {
			DeviceMonitorHost
		},
		data() {
			return {
				state_3010_len: 0,
				state_3020_len: 0,
				state_3030_len: 0,
				state_3040_len: 0,
				state_3050_len: 0,
				state_3060_len: 0,
				list1: [{}, {}],
				loadingDevice: true,
				AlarmList: [],
				chartIcon: chartIcon,
				green0Icon: green0Icon,
				red0Icon: red0Icon,
				backLine: backLine,
				showPage: false,
				scaleStyle: 'transform: translate(-50%, -50%) scale(1, 1);', // 初始强制为1，防止图表变小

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
				AreaCode: "",
				AreaList: [],
				AreaId: "",
				showSubtitle: false,
				KpiObj: {},
				useKpiMockData: false,
				kpiCodeMap: {
					QualityRate: 'ProdAchvRate', // 工单完工入库率
					Oee: 'Oee', // 设备综合效率
					Mtbf: 'Mtbf', // 平均故障间隔时间(h)
					Mttr: 'Mttr' // 平均修复时间(min)
				},
				WaitingNum: 0,
				RunningNum: 0,
				SuspendNum: 0,
				FinishNum: 0
			};
		},
		computed: {
			isZiDongDevice() {
				return this.boardName === 'ZiDongDevice'
			},
			stateCounts() {
				return {
					3010: this.state_3010_len,
					3020: this.state_3020_len,
					3030: this.state_3030_len,
					3040: this.state_3040_len,
					3050: this.state_3050_len,
					3060: this.state_3060_len
				}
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
								color: this.$store.state.getLineColor
							}
						},
						label: {
							color: this.$store.state.getTextColor
						}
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
				this.initOeeChart();
				this.initAlarmChart();
				this.getArea()
				// this.getWorkerOrder()
			},
			getImg(item) {
				let EqImage = this.$getPathByServerPath(item)
				return EqImage
			},

			stopRolling() {
				if (timerDevice) {
					clearTimeout(timerDevice)
				}
				if (timerDaily) {
					clearTimeout(timerDaily)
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
			},
			getChartRef(refName) {
				const ref = this.$refs[refName];
				return Array.isArray(ref) ? ref[0] : ref;
			},
			initAlarmChart() {
				const chartNode = this.getChartRef('deviceAlarmChart');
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
									color: this.$store.state.getLineColor
								}
							},
							data: alarmData
						}]
					});
					this.charts.alarm = chart;
					this.getAlarmData()
				});
			},
			getAlarmData() {
				if (timerAlarm) {
					clearTimeout(timerAlarm)
				}
				timerAlarm = setTimeout(() => {
					this.getAlarmData()
				}, this.$store.state.EqTime)
				let start = moment().add(-6, 'days').format("YYYY-MM-DD 00:00:00")
				let end = moment().format("YYYY-MM-DD 23:59:59")
				let dateArr = this.$getDaysBetween(start, end)
				let url = "/api/FactoryModel/getEqParamRealTimeData?eqParamTypeId=" + this.$store.state
					.BaoJingParamTypeId + "&EqId=0"
				this.$http
					.post(url)
					.then(res => {
						if (this.$isApiSuccess(res)) {
							let result = this.$getApiData(res) || []
							result = result.filter(a => {
								return a.TagValue == 1 || a.TagValue == "1"
							})
							result = [{ //////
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
									text: '{name|今日报警}\n{val|' + datas.length + '}',
									left: result1.length == 0 ? '50%' : '35%'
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
									data: datas,
									center: result1.length == 0 ? ['50%', '50%'] : ['35%', '50%']
								}]
							});
						}
					})
			},
			initOeeChart() {
				if (this.isZiDongDevice) {
					return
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
				//工单完工入库率：<85 红，85~92 黄，>=92 绿
				const chartNodeTimeState = this.getChartRef('timeState');
				if (!chartNodeTimeState || !chartNodeTimeState.init) return;
				let optionsTimeState = JSON.parse(JSON.stringify(options))
				optionsTimeState.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.92, "#e6be38"],
					[1, "#07a16e"],
				]
				optionsTimeState.series[0].data[0].value = 0 //值
				// optionsTimeState.series[0].detail.textStyle.color = '#e7be38' //字颜色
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

				} else {

					chartNodeTimeState.init(echarts, chart => {
						chart.setOption(optionsTimeState)
						this.charts.timeState = chart;
					})
				}
				//性能开动率 
				const chartNodePerformance = this.getChartRef('performanceState');
				if (!chartNodePerformance || !chartNodePerformance.init) return;
				let optionsPerformance = JSON.parse(JSON.stringify(options))
				optionsPerformance.series[0].axisLine.lineStyle.color = [
					[0.85, "#ff4b54"],
					[0.95, "#e6be38"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsPerformance.series[0].data[0].value = 0 //值
				// optionsPerformance.series[0].detail.textStyle.color = '#07a16e' //字颜色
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

				} else {
					chartNodePerformance.init(echarts, chart => {
						chart.setOption(optionsPerformance)
						this.charts.performanceState = chart;
					})

				}
				//设备综合效率 
				const chartNode = this.getChartRef('chartOee');
				if (!chartNode || !chartNode.init) return;
				let optionsOee = JSON.parse(JSON.stringify(options))
				optionsOee.series[0].axisLine.lineStyle.color = [
					[0.60, "#ff4b54"],
					[0.85, "#e6be38"], //黄字 #e7be38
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

				} else {

					chartNode.init(echarts, chart => {
						chart.setOption(optionsOee)
						this.charts.chartOee = chart;
					})
				}
			},
			initStateChart(num1, num2, num3, num4) {
				return
				const chartNode = this.getChartRef('chartState');
				if (!chartNode || !chartNode.init) return;

				let statelist = [{
					name: "待机",
					value: num1
				}, {
					name: "生产",
					value: num2
				}, {
					name: "故障",
					value: num3
				}, {
					name: "计划外",
					value: num4
				}, {
					name: "",
					value: "0"
				}]
				let sum = 0;
				statelist.map((item, index) => {
					sum += parseInt(item.value)
				})
				if (sum == 0) {
					sum = 1
				}

				let colors = ['#388dff', '#10b981', '#ef4444', '#9aa7ba',
					'rgba(0,0,0,0)'
				] //3010 待机;3020 生产; 3030 故障; 3040 计划外
				statelist[statelist.length - 1].value = sum
				let options = {
					animation: false,
					color: colors,
					series: [{
						name: "",
						type: "pie",
						hoverAnimation: false,
						startAngle: -180,
						radius: ["90%", "120%"],
						center: ["50%", "65%"],
						label: {
							color: this.$store.state.getTextColor,
							fontSize: 11,
							// formatter: '{b}：{c}'
							formatter: function(data) {
								if (data.name == '') {
									return ''
								} else {
									return data.name + "：" + data.value
								}
							}
						},
						labelLine: {
							show: true,
							length: 2,
							length2: 25,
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
			getArea() {
				this.$http.post("/api/FactoryModel/GetAreaList", "{}").then(res => {
					if (this.$isApiSuccess(res)) {
						let result = this.$getApiData(res).Collection
						this.AreaList = result
						let areaList = this.AreaCode.split(",")
						let list = this.AreaList.filter(a => {
							return areaList.indexOf(a.AreaCode) > -1
						})
						if (list.length == 0) {
							this.loadingDevice = false
							return
						} else {
							this.AreaId = list.map(a => {
								return a.AreaId
							})
							if (!this.isZiDongDevice) {
								this.getAreaDailyKpi()
							}
							this.getDevices(1)
							// this.getWorkOrders()
						}

					}
				})
			},


			getChangePercent(val0, val1) { //val0当前值 ，val1本周平均
				let p = val1 == 0 ? 0 : parseFloat(((val0 - val1) / val1 * 100).toFixed(2))
				return p
			},
			// 工单完工入库率：>=92 绿；[85, 92) 黄；<85 红
			getColorQualityRate(value) {
				if (value >= 92) return '#07a16e'
				if (value >= 85) return '#e6be38'
				return '#ff4b54'
			},
			// 设备综合效率（对齐 OverviewBoard3 Oee）
			getColorOee(value) {
				if (value >= 85) return '#07a16e'
				if (value >= 60) return '#e6be38'
				return '#ff4b54'
			},
			// MTBF(h)：越大越好
			getColorMtbf(value) {
				if (value >= 500) return '#07a16e'
				if (value >= 200) return '#e6be38'
				return '#ff4b54'
			},
			// MTTR(min)：越小越好
			getColorMttr(value) {
				if (value <= 30) return '#07a16e'
				if (value <= 60) return '#e6be38'
				return '#ff4b54'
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
			// 越大越好的指标趋势（MTBF / 百分比类）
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
			// 越小越好的指标趋势（MTTR）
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
					const dayVals = dayLists.map(list => this.pickCubePercent(list))
					const weekVals = weekLists.map(list => this.pickCubePercent(list))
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
					this.updateGauge('timeState', 96)
					this.updateGauge('chartOee', 88)
					this.applyKpiTrend('Mtbf', 620, 480)
					this.applyKpiTrendLowerBetter('Mttr', 25, 40)
					this.getPerformanceKpi().then(scheduleNext).catch(scheduleNext)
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
					this.loadKpiByCode('QualityRate', map.QualityRate, areaIds, today, weekStart),
					this.loadKpiByCode('Oee', map.Oee, areaIds, today, weekStart),
					this.loadKpiRawByCode('Mtbf', map.Mtbf, areaIds, today, weekStart, false),
					this.loadKpiRawByCode('Mttr', map.Mttr, areaIds, today, weekStart, true),
					this.getPerformanceKpi()
				]).then(() => {
					this.updateGauge('timeState', this.KpiObj.QualityRate)
					this.updateGauge('chartOee', this.KpiObj.Oee)
					scheduleNext()
				}).catch(() => {
					scheduleNext()
				})
			},
			// 性能效率暂仍走旧接口
			getPerformanceKpi() {
				const start = this.$moment().format('YYYY-MM-DD')
				return this.$http.post('/api/PerfAnalysis/GetAreaDailyKpi?statsDateTime=' + start, JSON.stringify(this
					.AreaId)).then(res => {
					if (!this.$isApiSuccess(res)) {
						return
					}
					const result = this.$getApiData(res) || {}
					const PerformanceRate = result.PerformanceRate ? result.PerformanceRate * 100 : 0
					this.updateGauge('performanceState', PerformanceRate)
				}).catch(() => {})
			},

			getDevices(n) {
				if (!this.AreaId || (Array.isArray(this.AreaId) && this.AreaId.length == 0)) {
					return
				}
				const areaIds = Array.isArray(this.AreaId) ? this.AreaId : [this.AreaId]
				const scheduleNext = () => {
					if (timerDevice) {
						clearTimeout(timerDevice)
					}
					timerDevice = setTimeout(() => {
						this.getDevices()
					}, this.$store.state.EqTime)
				}
				const areaIdsParam = areaIds.join(',')
				this.$http.post('/api/DataViz/GetAreaWorkCenterOverview?areaIds=' + areaIdsParam, '{}')
					.then(res => {
						this.loadingDevice = false
						scheduleNext()
						if (!this.$isApiSuccess(res)) {
							return
						}
						let result = this.$getApiData(res) || []
						result.sort((a, b) => String(a.WorkCenterCode).localeCompare(String(b.WorkCenterCode)))

						// 3010 待机;3020 生产;3030 故障;3040 计划外;3050 调试;3060 计划内
						this.state_3010_len = result.filter(a => a.EqStatus == 3010).length
						this.state_3020_len = result.filter(a => a.EqStatus == 3020).length
						this.state_3030_len = result.filter(a => a.EqStatus == 3030).length
						this.state_3040_len = result.filter(a => a.EqStatus == 3040).length
						this.state_3050_len = result.filter(a => a.EqStatus == 3050).length
						this.state_3060_len = result.filter(a => a.EqStatus == 3060).length
						this.deviceList = result
					}).catch(() => {
						this.loadingDevice = false
						scheduleNext()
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
						if (this.$isApiSuccess(res)) {
							let result = this.$getApiData(res).Collection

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

	.table-out {
		height: calc(100% - 56px);
	}

	.table-body {
		height: 100%;
		overflow: auto;
		font-weight: normal;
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
</style>
