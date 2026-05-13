<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view class="dashboard-container" :style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board></header-board>
			<view class="main-content" style="flex: 0.15;">
				<view class="left-panel">
					<view class='chart-icon' style="left: -75%;">
					</view>
					<view class="kpi-card" style="justify-content: flex-start;">
						<view class="kpi-title">综合效率（OEE）</view>
						<view :class="['kpi-value' ]">
							82.5%
							<text :class="['trend','up']">
								2.8%
								<image :src="green0Icon" style="width:8px;height:12px;margin-left: 3px;"></image>
								<!-- <image :src="red0Icon" v-else style="width:8px;height:12px;margin-left: 3px"></image> -->
							</text>
						</view>
						<view class="kpi-target"><text>目标: </text> 90%</view>
					</view>
				</view>

				<view class="right-panel">
					<view class="chart-row">
						<view class="chart-box">
							<!-- <view class='chart-icon'>
								<image :src="chartIcon" style="width:100%;height:4px;"></image>
							</view>
							<view class="chart-header">
								<text class="title"> <i class="scutumfont scutum-zhuzhuangtu"></i> 达成率趋势</text>

							</view>
							<view class="chart-content">
								<l-echart ref="oeeChart"></l-echart>
							</view> -->
							<view class="kpi-card" style="justify-content: flex-start;">
								<view class="kpi-title">安灯呼叫</view>
								<view class='andon-container'>
									<view class='andon-item'>
										<view class='andon-circle andon-circle-red'>20</view>
										<view class='andon-text'>设备</view>
									</view>
									<view class='andon-item'>
										<view class='andon-circle andon-circle-red'>10</view>
										<view class='andon-text'>缺料</view>
									</view>
									<view class='andon-item'>
										<view class='andon-circle andon-circle-yellow'>10</view>
										<view class='andon-text'>质量</view>
									</view>
									<view class='andon-item'>
										<view class='andon-circle andon-circle-yellow'>8</view>
										<view class='andon-text'>工艺</view>
									</view>
									<view class='andon-item'>
										<view class='andon-circle andon-circle-yellow'>5</view>
										<view class='andon-text'>人员</view>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>

			<view class="footer-devices">
				<view class="device-card" v-for="(device, index) in deviceList" :key="index" style="padding-top: 30px;">

					<view class="device-img-placeholder">
						<!-- :src="getImg(device.WorkCenterImage)" -->
						<image mode="aspectFit" style="width: 100%;height: 100%;" v-if="device.WorkCenterImage"
							:src="device.WorkCenterImage" class='eq-img'></image>
					</view>
					<view class='device-state-line' :state='device.WorkCenterStatus'></view>
					<view class="device-bottom">
						<view class="detail-item"><text class="label">生产中心:</text>{{ device.WorkCenterName }}</view>
						<view class="detail-item"><text class="label">设备编码:</text>{{device.EqCode}}</view>
						<view class="detail-item"><text class="label">设备名称:</text>{{device.EqName}}</view>
						<view class="detail-item">
							<text class="label">运行状态:</text>
							<view style="display: flex;">
								<text style="display: block;"
									:class="['status-dot', 'status-dot-'+device.WorkCenterStatus]">
									<i style="display: block;" v-if='device.WorkCenterStatus==3010'
										class="scutumfont scutum-dengdai"></i>
									<i style="display: block;" v-if='device.WorkCenterStatus==3020'
										class="scutumfont scutum-yunhang1"></i>
									<i style="display: block;" v-if='device.WorkCenterStatus==3030'
										class="scutumfont scutum-andenghujiao"></i>
									<i style="display: block;" v-if='device.WorkCenterStatus==3040'
										class="scutumfont scutum-yunhang"></i>
								</text>
								<text style="display: block;">{{ getStatusName(device.WorkCenterStatus) }}</text>
							</view>
						</view>
						<view class="detail-item"><text class="label">今日/昨日产量:</text>{{ device.Num1 }}/{{ device.Num2 }}</view>
						<view class="detail-item"><text
								class="label">开动率:</text>{{ parseFloat((device.Oee).toFixed(1)) }}%
						</view>
						<view class="detail-item"><text class="label">生产周期:</text>{{ device.Num3 }}s</view>
						<view class="detail-item"><text class="label">生产产品:</text>{{ device.ProductName }}</view>
						<view class="detail-item"><text class="label">产品规格:</text>{{ device.ProductSpc }}</view>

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
	let img1=require("@/common/images/eq1.png")
	let img2=require("@/common/images/eq2.png")
	import * as echarts from 'echarts';
	const colorList = ['#3b82f6', '#fe69b8', '#ffd23e', '#afb6c8', '##55dc79', '#8b5cf6', '#c23531', '#00ff00', '#55007f',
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
	export default {
		name: 'Dashboard',
		data() {
			return {
				img1:img1,
				img2:img2,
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
				this.getDevices(1)
			},
			getStatusName(state) {
				if (state == 3010) {
					return "待机"
				} else if (state == 3020) {
					return "生产"
				} else if (state == 3030) {
					return "故障"
				} else if (state == 3040) {
					return "离线"
				} else {
					return state
				}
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


			},
			getDevices(n) {
				this.deviceList=[
					{'WorkCenterName':"车间1",'EqName':'1#','EqCode':'#1','WorkCenterStatus':3020,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img1},
					{'WorkCenterName':"车间1",'EqName':'1#','EqCode':'#1','WorkCenterStatus':3020,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img2},
					{'WorkCenterName':"车间2",'EqName':'2#','EqCode':'#2','WorkCenterStatus':3010,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img1},
					{'WorkCenterName':"车间2",'EqName':'2#','EqCode':'#2','WorkCenterStatus':3030,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img2},
					{'WorkCenterName':"车间3",'EqName':'3#','EqCode':'#3','WorkCenterStatus':3040,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img1},
					{'WorkCenterName':"车间3",'EqName':'4#','EqCode':'#4','WorkCenterStatus':3020,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img2},
					{'WorkCenterName':"车间3",'EqName':'4#','EqCode':'#4','WorkCenterStatus':3010,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img1},
					{'WorkCenterName':"车间3",'EqName':'5#','EqCode':'#5','WorkCenterStatus':3020,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img2},
					{'WorkCenterName':"车间4",'EqName':'6#','EqCode':'#6','WorkCenterStatus':3030,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img1},
					{'WorkCenterName':"车间4",'EqName':'6#','EqCode':'#6','WorkCenterStatus':3020,'Num1':80,'Num2':75,'Oee':80,'Num3':30,'ProductName':'多功能插排','ProductSpc':'A001','WorkCenterImage':img2},
				]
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
				// 					console.log(result1)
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
	.andon-container {
		position: absolute;
		left: 150px;
		right: 50px;
		top: 20px;
		bottom: 10px;
		display: flex;
		justify-content: left;
	}

	.andon-item {
		position: relative;
		margin: 0 20px;
	}

	.andon-circle {
		width: 50px;
		height: 50px;
		border-radius: 100px;
		border: 2px solid #000;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 18px;
	}

	.andon-circle-red {
		background-color: #ff3e3e;
		color: #fff;
	}

	.andon-circle-yellow {
		background-color: #ffe74b;
		color: #000;

	}

	.andon-text {
		text-align: center;
		margin-top: 4px;
	}

	.footer-devices {
		flex-wrap: wrap;
	}

	.device-card {
		height: 400px;
		width: calc(20% - 12px);
		box-sizing: border-box;
		margin-bottom: 10px;
	}

	.device-img-placeholder {
		position: relative;
		bottom: 0;
		right: 0;
		margin: auto;
	}

	.device-card {
		border-top: none !important;
		border-radius: 6px !important;
	}

	.device-card:before,
	.device-card:after,
	.device-top:after {
		display: none;
	}

	.device-state-line {
		position: absolute;
		left: 0;
		top: 0;
		width: 100%;
		height: 30px;
	}
.device-state-line[state='3010']{
	background: linear-gradient(to right, #388dff, #fff);
}
.device-state-line[state='3020']{
	background: linear-gradient(to right, #10b981, #fff);
}
.device-state-line[state='3030']{
	background: linear-gradient(to right, #ef4444, #fff);
}
.device-state-line[state='3040']{
	background: linear-gradient(to right, #9aa7ba, #fff);
}
	.detail-item .label {
		width: 100px;
	}

	.detail-item {
		display: flex;
		justify-content: space-between;
	}
	// 深色模式
	.screen-wrapper-1 {
		.device-state-line[state='3010']{
			background: linear-gradient(to right, #388dff, #262639);
		}
		.device-state-line[state='3020']{
			background: linear-gradient(to right, #10b981, #262639);
		}
		.device-state-line[state='3030']{
			background: linear-gradient(to right, #ef4444, #262639);
		}
		.device-state-line[state='3040']{
			background: linear-gradient(to right, #9aa7ba, #262639);
		}
	}
</style>