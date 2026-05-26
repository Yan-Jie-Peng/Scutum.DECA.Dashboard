//折线图-蓝色

import * as echarts from 'echarts'
import store from '@/store';

export function optionLine2() {
	return {
		grid: {
			top: '10%',
			left: '1%',
			right: '2%',
			bottom: '2%',
			containLabel: true
		},
		animation: false,
		xAxis: {
			type: 'category',
			// data: [],
			axisLabel: {
				color: store.state.getTextColor,
			fontSize: store.state.xAxisLabelSize,
			}
		},

		yAxis: {
			type: 'value',
			axisLabel: {
				color: store.state.getTextColor,
				fontSize:store.state.yAxisLabelSize,
				// formatter: '{value}%'
			},
			splitLine: {
				show: true,
				lineStyle: {
					color: store.state.getLineColor,
					type: 'solid'
				}
			},
		},
		series: [{
			// data: [],
			type: 'line',
			smooth: true,
			symbol: 'none',
			itemStyle: {
				color: 'rgba(74, 119, 254, 1)'
			},
			areaStyle: {
				// 【核心修改】使用 LinearGradient 实现从上(y=0)到下(y=1)的渐变
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
						offset: 0,
						color: 'rgba(74, 119, 254, 0.3)'
					}, // 顶部颜色
					{
						offset: 1,
						color: 'rgba(74, 119, 254, 0)'
					} // 底部颜色（透明）
				])
			},
		}]
	}
}