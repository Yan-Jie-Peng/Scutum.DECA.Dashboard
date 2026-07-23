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
					<view class="main-content" style="flex: 1;padding: 0;">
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
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								{{KpiObj.Mtbf?  $safeFormatNumber(KpiObj.Mtbf,0):0}}
								<text :class="['trend',KpiObj.MtbfTrendColor]">
									{{KpiObj.MtbfTrendValue}}%
									<i class="scutumfont scutum-xiangshang4" v-if="KpiObj.MtbfTrendColor=='green'"></i>
									<i class="scutumfont scutum-xiangxia4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text> {{KpiObj.MtbfAvg}}</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin: 0 0 15px 0;">
							<view class="kpi-title">平均修复时间(MTTR)</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								{{KpiObj.Mttr? $safeFormatNumber(KpiObj.Mttr,0):0}}
								<text :class="['trend',KpiObj.MttrTrendColor]">
									{{KpiObj.MttrTrendValue}}%
									<i class="scutumfont scutum-xiangxia4" v-if="KpiObj.MttrTrendColor=='green'"></i>
									<i class="scutumfont scutum-xiangshang4" v-else></i>
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text> {{KpiObj.MttrAvg}}</view>
						</view>
					</view>
					<view class="footer-devices" style="flex: 4;padding: 0;">
						<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0px;">
							<view class="state-num-container">
								<view class="state-num-item state-num-item-3010">
									<view class="state-num-name">待机：{{state_3010_len}}</view>
								</view>
								<view class="state-num-item state-num-item-3020">
									<view class="state-num-name">生产：{{state_3020_len}}</view>
								</view>
								<view class="state-num-item state-num-item-3030">
									<view class="state-num-name">故障：{{state_3030_len}}</view>
								</view>
								<view class="state-num-item state-num-item-3040">
									<view class="state-num-name">未开机：{{state_3040_len}}</view>
								</view>
								<view class="state-num-item state-num-item-3050">
									<view class="state-num-name">调试：{{state_3050_len}}</view>
								</view>
								<view class="state-num-item state-num-item-3060">
									<view class="state-num-name">计划内：{{state_3060_len}}</view>
								</view>
							</view>
							<view class="kpi-title">设备监控
							</view>
							<view v-if="displayList.length>0"
								style=" display: flex;flex-wrap: wrap;margin-top: 54px;position: relative;margin-bottom: 6px;overflow: hidden;">
								<view class="device-card" v-for="(device, index) in displayList"
									:key="device.WorkCenterId || index" :state="device.EqStatus">
									<image class="device-card-bg" :src="img1" mode="aspectFill"></image>
									<view class="device-card-head">
										<view class="device-card-code">{{ formatEqCode(device) }}</view>
										<view class="device-card-oee">
											{{ formatOee(device) }}%
										</view>
									</view>
									<view class="device-card-body">
										<view class="detail-item">
											<view class="detail-item-text1">工单：</view>
											<view class="detail-item-text2">{{ device.WorkOrderNo || '-' }}</view>
										</view>
										<view class="detail-item">
											<view class="detail-item-text1">产品：</view>
											<view class="detail-item-text2 detail-item-ellipsis">{{ device.ProductName || '-' }}</view>
										</view>
										<view class="detail-item">
											<view class="detail-item-text1">产量：</view>
											<view class="detail-item-text2">{{ formatQtyPair(device) }}</view>
										</view>
										<view class="detail-item">
											<view class="detail-item-text1">节拍：</view>
											<view class="detail-item-text2">{{ formatCyclePair(device) }}</view>
										</view>
									</view>
								</view>
							</view>
							<view v-else class='no-data-chart' style="margin-top: 64px;">暂无数据</view>
						</view>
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
				state_3010_len: 0,
				state_3020_len: 0,
				state_3030_len: 0,
				state_3040_len: 0,
				state_3050_len: 0,
				state_3060_len: 0,
				img1: img1,
				list1: [{}, {}],
				loadingDevice: true,
				startIndex: 0,
				visibleNum: 24, //每页显示多少条设备数据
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
				AreaCode: "",
				AreaList: [],
				AreaId: "",
				showSubtitle: false,
				KpiObj: {},
				WaitingNum: 0,
				RunningNum: 0,
				SuspendNum: 0,
				FinishNum: 0,
				isStart: false
			};
		},
		computed: {
			displayList() {
				const len = this.deviceList.length;
				// 1. 如果长度小于等于20，直接返回全部
				if (len <= this.visibleNum) {
					return this.deviceList;
				}

				// 2. 如果超过20个，利用取模运算实现循环读取
				const result = [];
				for (let i = 0; i < this.visibleNum; i++) {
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

			startRolling() {
				this.isStart = true
				// 如果数据不够，没必要开定时器
				// if (this.deviceList.length <= 3) return;
				if (this.timer) {
					clearTimeout(this.timer)
				}
				this.timer = setInterval(() => {
					if (this.startIndex + this.visibleNum >= this.deviceList.length) {
						this.startIndex = 0;
					} else {
						this.startIndex += this.visibleNum;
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
			getOeeColor(item) {
				const oee = Number(item.Oee || 0)
				const qty = Number(item.CpltQty || 0)
				let color = '#000'
				if (qty == 0 || oee < 0.6) {
					color = '#ff4b54'
				} else if (oee >= 0.6 && oee <= 0.85) {
					color = '#e6be38'
				} else if (oee > 0.85) {
					color = '#07a16e'
				}
				return color
			},
			formatOee(item) {
				const qty = Number(item.CpltQty || 0)
				const oee = Number(item.Oee || 0)
				if (qty == 0) {
					return 0
				}
				return parseFloat((oee * 100).toFixed(2))
			},
			formatEqCode(item) {
				const code = item.EqCode || item.WorkCenterCode || '-'
				if (!code || code === '-') {
					return '-'
				}
				return String(code).charAt(0) === '#' ? code : ('#' + code)
			},
			formatQtyPair(item) {
				return this.$safeFormatNumber(item.CpltQty, 0) + '/' + this.$safeFormatNumber(item.Qty, 0)
			},
			formatCyclePair(item) {
				// 接口目前仅有 CycleTime；有标准节拍字段后再补第二位
				const cycle = Number(item.CycleTime || 0)
				if (!cycle) {
					return '-/-'
				}
				return parseFloat(cycle.toFixed(1)) + '/-'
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
				//工单完工入库率 
				const chartNodeTimeState = this.getChartRef('timeState');
				if (!chartNodeTimeState || !chartNodeTimeState.init) return;
				let optionsTimeState = JSON.parse(JSON.stringify(options))
				optionsTimeState.series[0].axisLine.lineStyle.color = [
					[0.99, "#ff4b54"],
					[0.995, "#e6be38"], //黄字 #e7be38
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
					name: "未开机",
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
				] //3010 待机;3020 生产; 3030 故障; 3040 未开机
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
							this.getAreaDailyKpi()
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
			getAreaDailyKpi() {
				Promise.all([this.getTodayKpi(), this.getYesTodayKpi(), this.getWeekPeriodKpi()]).then(([result1, result2,
					result3
				]) => {
					if (timerDaily) {
						clearTimeout(timerDaily)
					}
					timerDaily = setTimeout(() => {
						this.getAreaDailyKpi()
					}, this.$store.state.dailyTime)
					this.KpiObj = result1
					this.KpiObj.Mtbf = this.KpiObj.Mtbf ?parseFloat(this.KpiObj.Mtbf.toFixed(2))  : 0
					this.KpiObj.Mttr = this.KpiObj.Mttr ? parseFloat(this.KpiObj.Mttr.toFixed(2)) : 0
					//本周平均MTBF
					let arrMtbf = result3.map(a => {
						return a.Mtbf ? a.Mtbf : 0
					})
					let MtbfAvg = arrMtbf.length == 0 ? 0 : arrMtbf.reduce((sum, current) => sum + current, 0) /
						arrMtbf.length
					this.KpiObj.MtbfAvg = parseFloat(MtbfAvg.toFixed(2))
					//比较MTBF
					let Mtbf0 = result1.Mtbf ? parseFloat(result1.Mtbf.toFixed(2)) : 0
					let Mtbf1 = this.KpiObj.MtbfAvg
					let MtbfTrendValue = 0
					let MtbfChangePercent = this.getChangePercent(Mtbf0, Mtbf1)
					if (MtbfChangePercent>= 0) {
						this.KpiObj.MtbfTrend = 'up'
						MtbfTrendValue = MtbfChangePercent
						this.KpiObj.MtbfTrendColor = 'green'
					} else if (MtbfChangePercent < 0 && MtbfChangePercent >-3) {
						this.KpiObj.MtbfTrend = 'down'
						MtbfTrendValue = -MtbfChangePercent
						this.KpiObj.MtbfTrendColor = 'yellow'
					} else {
						this.KpiObj.MtbfTrend = 'down'
						MtbfTrendValue = -MtbfChangePercent
						this.KpiObj.MtbfTrendColor = 'red'
					}
					this.KpiObj.MtbfTrendValue = MtbfTrendValue
					
				//本周平均MTTR
				let arrMttr = result3.map(a => {
					return a.Mttr ? a.Mttr : 0
				})
				let MttrAvg = arrMttr.length == 0 ? 0 : arrMttr.reduce((sum, current) => sum + current,
						0) /
					arrMttr.length
				this.KpiObj.MttrAvg = parseFloat(MttrAvg.toFixed((2)))
					//比较MTTR
					let Mttr0 = result1.Mttr ? parseFloat(result1.Mttr.toFixed(2)) : 0
					let Mttr1 = this.KpiObj.MttrAvg
					let MttrTrendValue = 0
					let MttrChangePercent = this.getChangePercent(Mttr0, Mttr1)
					if (MttrChangePercent <= 0) {
						this.KpiObj.MttrTrend = 'down'
						MttrTrendValue = -MttrChangePercent
						this.KpiObj.MttrTrendColor = 'green'
					} else if (MttrChangePercent >0 && MttrChangePercent < 3) {
						this.KpiObj.MttrTrend = 'up'
						MttrTrendValue = MttrChangePercent
						this.KpiObj.MttrTrendColor = 'yellow'
					} else {
						this.KpiObj.MttrTrend = 'up'
						MttrTrendValue = MttrChangePercent
						this.KpiObj.MttrTrendColor = 'red'
					}
					this.KpiObj.MttrTrendValue = MttrTrendValue
					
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
							//工单完工入库率
							let QualityRate = result.QualityRate ? result.QualityRate : 0
							this.charts.timeState.setOption({
								series: [{
									data: [{
										value: parseFloat(QualityRate.toFixed(
											2))
									}],
								}]
							})
							//性能开动率
							let PerformanceRate = result.PerformanceRate ? result.PerformanceRate : 0
							this.charts.performanceState.setOption({
								series: [{
									data: [{
										value: parseFloat(PerformanceRate.toFixed(
											2))
									}],


								}]
							})
							//设备综合效率
							let Oee = result.Oee ? result.Oee : 0
							this.charts.chartOee.setOption({
								series: [{
									data: [{
										value: parseFloat(Oee.toFixed(
											2))
									}],
								}]
							})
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
				Promise.all(areaIds.map(areaId =>
					this.$http.get('/api/DataViz/GetAreaWorkCenterOverview?areaId=' + areaId)
				)).then(resList => {
					this.loadingDevice = false
					scheduleNext()
					let result = []
					resList.forEach(res => {
						if (this.$isApiSuccess(res)) {
							result = result.concat(this.$getApiData(res) || [])
						}
					})
					const uniqMap = {}
					result.forEach(item => {
						uniqMap[item.WorkCenterId] = item
					})
					result = Object.keys(uniqMap).map(key => uniqMap[key])
					result.sort((a, b) => String(a.WorkCenterCode).localeCompare(String(b.WorkCenterCode)))

					// 3010 待机;3020 生产;3030 故障;3040 未开机;3050 调试;3060 计划内
					this.state_3010_len = result.filter(a => a.EqStatus == 3010).length
					this.state_3020_len = result.filter(a => a.EqStatus == 3020).length
					this.state_3030_len = result.filter(a => a.EqStatus == 3030).length
					this.state_3040_len = result.filter(a => a.EqStatus == 3040).length
					this.state_3050_len = result.filter(a => a.EqStatus == 3050).length
					this.state_3060_len = result.filter(a => a.EqStatus == 3060).length
					this.deviceList = result
					if (n == 1) {
						this.startRolling()
					}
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

	.table-body {
		height: 816px;
		overflow: auto;
		font-weight: normal;
	}

	.device-card {
		position: relative;
		overflow: hidden;
		border: 1px solid #d3d3d3;
		box-sizing: border-box;
		width: calc(100% / 6 - 12px);
		margin-right: 6px;
		margin-left: 6px;
		margin-bottom: 8px;
		padding: 12px 12px 10px 18px;
		border-radius: 10px;
		min-height: 148px;
	}

	.device-card-bg {
		position: absolute;
		left: 40px;
		top: 25px;
		right: 40px;
		bottom: 25px;
		width: auto;
		height: auto;
		filter: grayscale(100%);
		opacity: 0.2;
		pointer-events: none;
		z-index: 0;
	}

	.device-card-head,
	.device-card-body {
		position: relative;
		z-index: 1;
	}

	.device-card-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0;
	}

	.device-card-code {
		font-size: 18px;
		font-weight: 600;
	}

	.device-card-oee {
		font-size: 18px;
		font-weight: normal;
		color: #000;
	}

	.device-card-body .detail-item {
		display: flex;
		align-items: flex-start;
		line-height: 1.45;
		margin-bottom: 0;
		min-width: 0;
	}

	.screen-wrapper-1 .device-card {
		border: 1px solid #333;
	}

	.screen-wrapper-1 .device-card-oee {
		color: #f5f5f5;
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
		width: 8px;
		left: 0;
		top: 0;
		bottom: 0;
		height: 100%;
		background: #262639;
		border-radius: 10px 0 0 10px;
		z-index: 2;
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

	.device-card[state='3050']:before {
		background: #f59e0b;
	}

	.device-card[state='3060']:before {
		background: #8b5cf6;
	}

	.detail-item-text1 {
		flex: none;
		width: 42px;
		margin-bottom: 0;
		text-align: left;
		opacity: 0.75;
	}

	.detail-item-text2 {
		flex: 1;
		font-weight: 600;
		text-align: left;
		word-break: break-all;
		min-width: 0;
	}

	.detail-item-ellipsis {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		word-break: normal;
	}

	.detail-item-text1,
	.detail-item-text2 {
		font-size: 15px;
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

	.state-num-container {
		position: absolute;
		left: 124px;
		top: 18px;
		display: flex;
	}

	.state-num-item {
		position: relative;
		margin-right: 22px;
		font-size: 16px;
	}

	.state-num-item:before {
		position: absolute;
		content: '';
		width: 10px;
		top: 8px;
		bottom: 6px;
		left: -15px;
		border-radius: 16px;
	}

	.state-num-item-3010:before {
		background-color: #388dff;
	}

	.state-num-item-3020:before {
		background-color: #10b981;
	}

	.state-num-item-3030:before {
		background-color: #ef4444;
	}

	.state-num-item-3040:before {
		background-color: #9aa7ba;
	}

	.state-num-item-3050:before {
		background-color: #f59e0b;
	}

	.state-num-item-3060:before {
		background-color: #8b5cf6;
	}

	.state-block-container {
		position: absolute;
		right: 17px;
		top: 6px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 4px;
		width: 220px;
	}

	.state-block-item {
		padding: 4px 0;
		width: 53px;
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
		line-height: 18px;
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
</style>