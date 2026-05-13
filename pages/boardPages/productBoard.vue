<template>
	<view :class="'screen-wrapper '+'screen-wrapper-'+currentSkin" :style="{opacity:showPage?1:0}">
		<view class="dashboard-container" :style="scaleStyle">
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;top:0px;transform: rotateX(180deg);"></image>
			<image :src="backLine" style="width:1920px;height:207px;display: block;position: absolute;
			left: 0;bottom:0px;"></image>
			<header-board></header-board>
			<view class="main-content" style="flex: 1;">
				<view class="right-panel " style="margin-right: 15px;">
					<view class='chart-icon' style="left: -75%;">
					</view>
					<view class="kpi-card">
						<view class="kpi-title">工单监控</view>
						<view :class="['kpi-value' ]">
							<view class="table-out" style="height: 100%;padding: 18px 0 0 0;">
								<view class='table-head' style="font-weight: normal;">
									<view class='table-col' style="flex:1">工单号</view>
									<view class='table-col' style="flex:1">设备</view>
									<view class='table-col' style="flex:1">模具</view>
									<view class='table-col' style="flex:1">产品编码</view>
									<view class='table-col' style="flex:1">产品名称</view>
									<view class='table-col' style="flex:1">产品规格</view>
									<view class='table-col' style="flex:1">工单状态</view>
									<view class='table-col' style="flex:1">计划完成日期</view>
									<view class='table-col' style="flex:1">完成/计划（进度)</view>
									<view class='table-col' style="flex:2">合格/不合格（合格率）</view>
								</view>
								<view class="table-body" v-show="displayList.length>0">
									<view class="table-row" v-for="item,index in displayList" :key="index">
										<view class="table-col" style="flex:1">WO100{{index}}</view>
										<view class="table-col" style="flex:1">{{index+1}}#机台</view>
										<view class="table-col" style="flex:1">M000{{index+1}}</view>
										<view class="table-col" style="flex:1">{{item.SalesNo}}</view>
										<view class="table-col" style="flex:1">{{item.ProductName}}</view>
										<view class="table-col" style="flex:1">***</view>
										<view class="table-col" style="flex:1">
											<view :class="'status-name status-'+item.statusColor">{{item.StatusName}}</view>
										</view>
										<view class="table-col" style="flex:1">2026/04/16</view>
										<view class="table-col" style="flex:1">90/100（90%）</view>
										<view class="table-col" style="flex:2">100/0（100%）</view>
									</view>
								</view>
							</view>
						</view>
					</view>



				</view>

				<view class="left-panel">
					<view class='chart-icon' style="left: -75%;">
					</view>
					<view class="kpi-card">
						<view class="kpi-title">设备状态概览</view>
						<view :class="['kpi-value' ]">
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
						</view>
					</view>
					<view class="kpi-card">
						<view class="kpi-title">生产任务概览</view>
						<view :class="['kpi-value']">
							<view class='state-block-container'>
								<view class="state-block-item state-block-item-purple">
									<view class="state-block-num">10</view>
									<view>待生产</view>
								</view>
								<view class="state-block-item state-block-item-green1">
									<view class="state-block-num">30</view>
									<view>生产中</view>
								</view>
								<view class="state-block-item state-block-item-orange">
									<view class="state-block-num">5</view>
									<view>暂停中</view>
								</view>
								<view class="state-block-item state-block-item-gray1">
									<view class="state-block-num">20</view>
									<view>已完成</view>
								</view>
							</view>
						</view>
					</view>
					<view class="kpi-card">
						<view class="kpi-title">质量待检概览</view>
						<view :class="['kpi-value']">
							<view class='state-block-container'>
								<view class="state-block-item state-block-item-orange" style='width:71px'>
									<view class="state-block-num">2</view>
									<view>首件检</view>
								</view>
								<view class="state-block-item state-block-item-orange" style='width:71px'>
									<view class="state-block-num">5</view>
									<view>过程检</view>
								</view>
								<view class="state-block-item state-block-item-orange" style='width:71px'>
									<view class="state-block-num">0</view>
									<view>最终检</view>
								</view>
							</view>
						</view>
					</view>
					<view class="kpi-card" style="flex:3">
						<view class="kpi-title">生产动态跟踪</view>
						<view :class="['kpi-value']">
							<view class='operation-list-container'>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/12 10:00</text>
									<text> --- 管理员在1#机台<text class='action-green'>启动</text>工单WO1001
									</text>
								</view>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/13 11:00</text>
									<text> --- 管理员在2#机台<text class='action-orange'>暂停</text>工单WO1002
									</text>
								</view>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/13 15:00</text>
									<text> --- 管理员在2#机台<text class='action-gray'>完成</text>工单WO1002
									</text>
								</view>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/12 10:00</text>
									<text> --- 管理员在1#机台<text class='action-green'>启动</text>工单WO1001
									</text>
								</view>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/13 11:00</text>
									<text> --- 管理员在2#机台<text class='action-orange'>暂停</text>工单WO1002
									</text>
								</view>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/13 15:00</text>
									<text> --- 管理员在2#机台<text class='action-gray'>完成</text>工单WO1002
									</text>
								</view>
								<view class='operation-list-item'>
									<text class='operation-list-time'>2026/04/12 10:00</text>
									<text> --- 管理员在1#机台<text class='action-green'>启动</text>工单WO1001
									</text>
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
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName:'待生产',
					statusColor:'blue'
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
					StatusName:'待生产',
					statusColor:'blue'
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
					StatusName:'待生产',
					statusColor:'blue'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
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
					StatusName:'生产中',
					statusColor:'green'
				},{
					SalesNo: "SN1001",
					DeliveryData: "2026-05-18",
					OrderData: "2026-04-13",
					ProductName: "多功能插排",
					ProductSpc: "白色，3个五孔，2个两孔",
					Quantity: 200,
					Quantity1: 100,
					Quantity2: 150,
					EndTime: "2026-04-25",
					StatusName:'暂停中',
					statusColor:'orange'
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
					StatusName:'暂停中',
					statusColor:'orange'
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
					StatusName:'暂停中',
					statusColor:'orange'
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

	.state-block-container {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-top: 18px;
	}

	.state-block-item {
		padding: 15px 0;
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
	.table-col{
		display: flex;
		align-items: center;
		justify-content: center;
	}
.status-name{
    padding: 0px 4px;
    border-radius: 4px;
    font-size: 13px;
    height: 26px;
    width: 45px;
    line-height: 28px;
    color: #fff;
}
.status-blue{
		background-color: #7a5fee;
}
.status-green{
		background-color: #30c177;
}
.status-orange{
		background-color: #fe9d3e;
}
	.operation-list-container {
		position: relative;
		height: 400px;
		padding-top: 10px;
		box-sizing: border-box;
	}

	.operation-list-item {
		padding: 4px;
		font-size: 15px;
		margin-bottom: 8px;
		font-weight: normal;
		background-color: #e1e4ef;
	}

	.operation-list-time {
		font-weight: bold;
		font-style: italic;
	}

	.action-green,
	.action-orange,
	.action-gray {
		padding: 1px 2px;
	}
</style>