<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view :class="showSubtitle?'dashboard-container-subtitle dashboard-container':'dashboard-container'" :style="scaleStyle">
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
							<view class="kpi-title">良品率</view>
							<view class="chart-content">
								<l-echart ref="goodState"></l-echart>
							</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin: 0 15px 15px 15px; ">
							<view class="kpi-title">人均时产能UPPH</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								90
								<text :class="['trend','up']">
									2.8%
									<image :src="green0Icon" style="width:8px;height:12px;margin-left: 3px;"></image>
									<!-- <image :src="red0Icon" v-else style="width:8px;height:12px;margin-left: 3px"></image> -->
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text> 90</view>
						</view>
						<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 15px;">
							<view class="kpi-title">产距时间CT</view>
							<view :class="['kpi-value' ]" style="margin-top: 54px;height: auto;">
								90
								<text :class="['trend','up']">
									2.8%
									<image :src="green0Icon" style="width:8px;height:12px;margin-left: 3px;"></image>
									<!-- <image :src="red0Icon" v-else style="width:8px;height:12px;margin-left: 3px"></image> -->
								</text>
							</view>
							<view class="kpi-target"><text>本周平均: </text> 90</view>
						</view>
					</view>
					<view class="footer-devices" style="flex: 4;padding: 0;">
						<view class="kpi-card" style="justify-content: flex-start;margin-bottom: 0px;">
							<view class='state-block-container'>
								<view class="state-block-item state-block-item-blue">
									<view class="state-block-num">1</view>
									<view>待机</view>
								</view>
								<view class="state-block-item state-block-item-green">
									<view class="state-block-num">5</view>
									<view>生产</view>
								</view>
								<view class="state-block-item state-block-item-red">
									<view class="state-block-num">0</view>
									<view>故障</view>
								</view>
								<view class="state-block-item state-block-item-gray">
									<view class="state-block-num">2</view>
									<view>离线</view>
								</view>
							</view>
							<view class="kpi-title">生产监控</view>
							<view class="kpi-value" style="margin-top: 50px;height: calc(100% - 50px);">
								<view class="table-out" style="height: 100%;padding: 4px 0 0 0;">
									<view class='table-head'>
										<view class='table-col' style="flex:1">工单号</view>
										<view class='table-col' style="flex:1">产品编码</view>
										<view class='table-col' style="flex:1">产品名称</view>
										<view class='table-col' style="flex:1">产品规格</view>
										<view class='table-col' style="flex:1">数量</view>
										<view class='table-col' style="flex:1">状态</view>
										<view class='table-col' style="flex:1">设备</view>
										<view class='table-col' style="flex:1">模具</view>
										<view class='table-col' style="flex:2">达成率</view>
									</view>
									<view class="table-body" v-show="WorkOrderList.length>0">
										<view class="table-row" v-for="item,index in WorkOrderList" :key="index">
											<view class="table-col" style="flex:1">WO100{{index}}</view>
											<view class="table-col" style="flex:1">{{item.SalesNo}}</view>
											<view class="table-col" style="flex:1">{{item.ProductName}}</view>
											<view class="table-col" style="flex:1">***</view>
											<view class="table-col" style="flex:1">100</view>
											<view class="table-col" style="flex:1">
												<view :class="'status-name status-'+item.statusColor">
													{{item.StatusName}}
												</view>
											</view>
											<view class="table-col" style="flex:1">{{index+1}}#机台</view>
											<view class="table-col" style="flex:1">M000{{index+1}}</view>

											<view class="table-col" style="flex:2">
												<progress :percent="80" stroke-width="5" state='green' />
												<text style="width: 100px;text-align: left;">80%</text>
											</view>
										</view>
									</view>
								</view>
							</view>

						</view>
					</view>

				</view>

				<view class="left-panel" style="width: 420px;">
					<view class="kpi-card" style="margin-bottom: 0;">
						<view class="kpi-title">生产异常TOP</view>
						<view class="chart-content">
							<l-echart ref="andonChart"></l-echart>
						</view>
					</view>
					<view class="kpi-card" style="margin-bottom: 0;flex:3;margin-top: 15px;">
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
					</view>

				</view>
			</view>
		</view>
			<subtitle @visibleSubtitle="setVisibleSubtitle"></subtitle>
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
				showSubtitle:false,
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
		onLoad(option) {
			this.boardName = option.name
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
			setVisibleSubtitle(val){
				this.showSubtitle=val
			},
			updateSkin() {
				this.initOeeChart()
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
			initAllCharts() {
				this.initOeeChart();
				this.getDevices(1)
				this.getWorkOrders()
				this.initAndonChart();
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
				}, durationTime0)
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
						center: ["50%", "70%"],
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
								color: '#ff4b54',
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
				//达成率    
				const chartNodeAchievement = this.getChartRef('achievementState');
				if (!chartNodeAchievement || !chartNodeAchievement.init) return;
				let optionsAchievement = JSON.parse(JSON.stringify(options))
				optionsAchievement.series[0].axisLine.lineStyle.color = [
					[0.72, "#ff4b54"],
					[0.85, "#ffd23e"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsAchievement.series[0].data[0].value = 94 //值
				optionsAchievement.series[0].detail.textStyle.color = '#07a16e' //字颜色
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
					[0.85, "#ff4b54"],
					[0.92, "#ffd23e"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsTotal.series[0].data[0].value = 90 //值
				optionsTotal.series[0].detail.textStyle.color = '#07a16e' //字颜色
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
				//良品率
				const chartNode = this.getChartRef('goodState');
				if (!chartNode || !chartNode.init) return;
				let optionsGoodState = JSON.parse(JSON.stringify(options))
				optionsGoodState.series[0].axisLine.lineStyle.color = [
					[0.99, "#ff4b54"],
					[0.995, "#ffd23e"], //黄字 #e7be38
					[1, "#07a16e"],
				]
				optionsGoodState.series[0].data[0].value = 99.6 //值
				optionsGoodState.series[0].detail.textStyle.color = '#07a16e' //字颜色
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
						center: ["50%", "70%"],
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
			getDevices(n) {
				let testData = [{
					WorkCenterName: "1#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "2#机台",
					WorkCenterStatus: 3010,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}, {
					WorkCenterName: "3#机台",
					WorkCenterStatus: 3020,
					CalcQty: 10719,
					Ct: 16.34,
					CycleCount: 304647,
					Oee: 1,
					Qty: 5000,
					WorkOrderNo: "WO20261045",
					WorkCenterImage: img1,
				}]
				this.deviceList = testData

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
			getWorkOrders(n) {
				this.WorkOrderList = [{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '待生产',
					statusColor: 'blue'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '待生产',
					statusColor: 'blue'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '待生产',
					statusColor: 'blue'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '生产中',
					statusColor: 'green'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '暂停中',
					statusColor: 'orange'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '暂停中',
					statusColor: 'orange'
				}, {
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName: '暂停中',
					statusColor: 'orange'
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
	}

	.status-name {
		padding: 0px 4px;
		border-radius: 4px;
		font-size: 13px;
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
</style>