//柱状图-紫色，顶部有横杠

import * as echarts from 'echarts'
import store from '@/store';

export function optionBar1() {
	return {
		grid: {
			top: '15%',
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
							fontSize:store.state.xAxisLabelSize,
			}
		},

		yAxis: {
			type: 'value',
			axisLabel: {
				color: store.state.getTextColor,
							fontSize: store.state.yAxisLabelSize,
			},
			splitLine: false
		},
		series: [{
				data: [0, 0, 0, 0, 0, 0, 0],//柱子背景色--暂时不显示背景
				type: 'bar',
				barWidth: '25%',
				barGap: '-100%', // 调整柱形间的距离
				itemStyle: {
					color: store.state.currentSkin == 1 ? store.state.barBackDark : store.state.barBackLight,
					borderRadius: 0
				},
				z: 1
			},
			{
				// data: dataY1,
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
					show: false
				},
				z: 2
			},
			{ //顶部的白色横杠
				type: 'pictorialBar',
				symbol: 'rect',
				symbolSize: [15, 0],
				symbolOffset: [0, -6],
				symbolPosition: 'end',
				// data: dataY1,
				itemStyle: {
					color: '#7318FF',
				},
			},
		]
	}
}