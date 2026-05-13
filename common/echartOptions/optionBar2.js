//柱状图-横向的，用于排名等

import * as echarts from 'echarts'
import store from '@/store';

export function optionBar2() {
	return {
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
			// data: ['设备故障', '物料短缺', '人员操作', '工艺调整', '其他原因'],
			axisLine: {
				show: false
			},
			axisTick: {
				show: false
			},
			axisLabel: {
				color: store.state.getTextColor,
			},
		},
		series: [{
			type: 'bar',
			// data: [100, 100, 100, 100, 100],
			barWidth: '25%',
			barGap: '-100%', // 调整柱形间的距离
			itemStyle: {
				color: store.state.currentSkin == 1 ? store.state.barBackDark : store.state.barBackLight,
				borderRadius: [1, 1, 1, 1]
			},
			label: {
				show: false,
			}
		}, {
			type: 'bar',
			// data: [5, 10, 15, 28, 42],
			barWidth: '25%',
			itemStyle: {
				// color: function(params) {
				// 	// 5种蓝色由深到浅
				// 	const colorList = [
				// 		color1, // 最浅 (对应最后一个数据 5)
				// 		color1, // 浅色
				// 		color1, // 中等
				// 		color2, // 稍浅
				// 		color3, // 最深 (对应第一个数据 42)
				// 	];
				// 	return colorList[params.dataIndex];
				// },
				borderRadius: [1, 1, 1, 1]
			},
			// label: {
			// 	show: true,
			// 	position: ['100%', -15],
			// 	offset: [-20, 0],
			// 	color: store.state.getTextColor,
			// 	formatter: '{c}%'
			// }
		}]
	}
}