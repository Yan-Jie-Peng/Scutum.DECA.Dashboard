<!-- 设备绩效 -->
<template>
	<view class="card-out-container">
		<view class="card-name">人员绩效</view>
		<view class="card-content">
			<view class="card-circle-item">
				<view class="circle-item">
					<view :style="{width:cardWidth+'px',height:circleSizeHeight-50+'px'}" v-if="shows">
						<view :style="{transform: 'scale('+(1 / xScaleIn) +','+(1/ yScaleIn) +')','transform-origin': '0px 0px',width:(100 * xScaleIn+'%'),height:(100 * yScaleIn+'%')}">
							<l-echart ref="chart_1"></l-echart>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	let timerResize;
	import * as echarts from '@/uni_modules/lime-echart/static/echarts.min'
	let echartData = [{
			value: 2154,
			name: "报警1",
		},
		{
			value: 3854,
			name: "报警2",
		},
		{
			value: 3515,
			name: "报警3",
		},
		{
			value: 3515,
			name: "报警4",
		},
		{
			value: 3854,
			name: "报警5",
		},
	]

	export default {
		data() {
			return {
				shows: false,
				circleSize: 0,
				xScaleIn: 0,
				yScaleIn: 0,
				circleSizeWidth: 0,
				circleSizeHeight: 0,
				option: {
					grid: {
						left: '0%',
						right: '0%',
						bottom: '3%',
						top: '3%',
						containLabel: true,
					},
					xAxis: [{
						type: "category",
						//	boundaryGap: true,//坐标轴两边留白
						data: [
							"22:18",
							"22:23",
							"22:25",
							"22:28",
							"22:30",
							"22:33",
							"22:35",
							"22:40",
							"22:18",
							"22:23",
							"22:25",
							"22:28",
							"22:30",
							"22:33",
							"22:35",
							"22:40",
						],
						axisLabel: {
							//坐标轴刻度标签的相关设置。
							//		interval: 0,//设置为 1，表示『隔一个标签显示一个标签』
							//	margin:15,
							textStyle: {
								color: "#838383",
								fontStyle: "normal",
								fontFamily: "微软雅黑",
								fontSize: 24,
							},
							// rotate: 50,
						},
						axisTick: {
							//坐标轴刻度相关设置。
							show: false,
						},
						axisLine: {
							//坐标轴轴线相关设置
							lineStyle: {
								color: "#fff",
								opacity: 0.1,
							},
						},
						splitLine: {
							//坐标轴在 grid 区域中的分隔线。
							show: false,
						},
					}, ],
					yAxis: [{
						type: "value",
						splitNumber: 5,
						axisLabel: {
							textStyle: {
								color: "#838383",
								fontStyle: "normal",
								fontFamily: "微软雅黑",
								fontSize: 24,
							},
						},
						axisTick: {
							show: false,
						},
						splitLine: {
							show: true,
							lineStyle: {
								color: ["#fff"],
								opacity: 0.05,
							},
						},
					}, ],
					series: [
						{
							name: "",
							type: "line",
							label: {
								normal: {
									show: false,
								},
							},
							symbol: "none",
							itemStyle: {
								normal: {
									color: "#58B7FE", //改变折线点的颜色
									lineStyle: {
								     width:6,
									},
								},
							},areaStyle: {
								//区域填充样式
								normal: {
									//线性渐变，前4个参数分别是x0,y0,x2,y2(范围0~1);相当于图形包围盒中的百分比。如果最后一个参数是‘true’，则该四个值是绝对像素位置。
									color: new echarts.graphic.LinearGradient(
										0,
										0,
										0,
										1,
										[{
												offset: 0,
												color: "rgba(88, 183, 254, 1)",
											},
											{
												offset: 1,
												color: "rgba(88, 183, 254, 0.05)",
											},
										],
										false
									),
								},
							},
							data: [1, 13, 37, 35, 15, 13, 25, 21, 6, 45, 32, 2,6, 45, 32, 2],
						},
					],
				}
			}
		},

		props: ["cardName", "isCard", "minX", "minY", "maxX", "maxY", "blockWidth", "blockHeight", "spacing"], //
		components: {},
		computed: {
			cardWidth() {
				return (this.maxX - this.minX) * this.spacing + (this.maxX - this.minX + 1) * this.blockWidth
			},
			cardHeight() {
				return (this.maxY - this.minY) * this.spacing + (this.maxY - this.minY + 1) * this.blockHeight
			}
		},
		mounted() {
			this.setSize()
			let doc = this
			uni.onWindowResize((res) => {
				if (timerResize) {
					clearTimeout(timerResize)
				}
				timerResize = setTimeout(() => {
					doc.setSize()
				}, 500)
			})
		},
		methods: {
			setSize() {
				let circleWidthMax = this.cardWidth
				let circleHeightMax = this.cardHeight - 52
				let circleSize = circleWidthMax > circleHeightMax ? circleHeightMax : circleWidthMax
				this.circleSize = circleSize
				let self = this
				uni.getSystemInfo({
					success: function(res) {
						self.xScaleIn = res.windowWidth / 3840
						self.yScaleIn = res.windowHeight / 2160
						// 防止圆形缩放变形
						if (self.xScaleIn < self.yScaleIn) {
							self.circleSizeWidth = circleSize
							self.circleSizeHeight = self.circleSizeWidth * self.xScaleIn / self.yScaleIn

						} else {
							self.circleSizeHeight = circleSize
							self.circleSizeWidth = self.circleSizeHeight * self.yScaleIn / self.xScaleIn
						}
						self.shows = false
						self.$nextTick(function() {
							self.shows = true
							self.$nextTick(function() {
								self.setChart()
							})
						})
						let scale = self.xScaleIn < self.yScaleIn ? self.xScaleIn : self.yScaleIn
						self.option.xAxis[0].axisLabel.textStyle.fontSize = 24 * scale
						self.option.yAxis[0].axisLabel.textStyle.fontSize = 24 * scale
						self.option.series[0].itemStyle.normal.lineStyle.width=6 * scale
						// let r1 = 90 * scale,
						// 	r2 = 125 * scale
						// self.option.series[0].radius = [r1, r2]
						// self.option.series[1].radius = [r1 + (r2 - r1) / 2 - 7 * scale, r1 + (r2 - r1) / 2 + 7 * scale]
						// self.option.title.textStyle.fontSize = 36 * scale
					}
				})
			},
			setChart() {

				let echart1 = this.$refs['chart_1']
				if (echart1) {
					echart1.init(echarts, chart => {
						let option = JSON.parse(JSON.stringify((this.option)))
						chart.setOption(option);
					})
				}

			}
		}
	}
</script>

<style scoped>
	.card-out-container {
		position: relative;
		width: 100%;
		height: 100%;
	}

	.card-name {
		position: relative;
		width: 100%;
		height: 52px;
		line-height: 20px;
		font-size: 40px;
		color: #FFFFFF;
		font-weight: bold;
		padding-left: 60px;
		box-sizing: border-box;
		background-image: url(@/common/images/new_line.png);
		background-size: 368px 100%;
		background-position: left center;
		background-repeat: no-repeat;

	}

	.card-name:after {
		position: absolute;
		content: "";
		left: 236px;
		right: 0px;
		bottom: 9px;
		height: 4px;
		background-color: #46494a;
		border-top-left-radius: 14px;
		opacity: 0.9;
	}

	.card-content {
		position: relative;
		width: 100%;
		height: calc(100% - 52px);
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.circle-item {
		position: relative;
		width: 100%;
		height: auto;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0 40px;
		box-sizing: border-box;
	}

	.card-circle-item {
		position: relative;
		box-sizing: border-box;
	}
</style>