<template>
	<view class="kpi-card device-monitor-panel device-monitor-default" style="justify-content: flex-start;margin-bottom: 0px;">
		<view class="state-num-container">
			<view class="state-num-item state-num-item-3010">
				<view class="state-num-name">待机：{{ state_3010_len }}</view>
			</view>
			<view class="state-num-item state-num-item-3020">
				<view class="state-num-name">生产：{{ state_3020_len }}</view>
			</view>
			<view class="state-num-item state-num-item-3030">
				<view class="state-num-name">故障：{{ state_3030_len }}</view>
			</view>
			<view class="state-num-item state-num-item-3040">
				<view class="state-num-name">计划外：{{ state_3040_len }}</view>
			</view>
			<view class="state-num-item state-num-item-3050">
				<view class="state-num-name">调试：{{ state_3050_len }}</view>
			</view>
			<view class="state-num-item state-num-item-3060">
				<view class="state-num-name">计划内：{{ state_3060_len }}</view>
			</view>
		</view>
		<view class="kpi-title">设备监控</view>
		<view v-if="displayList.length > 0" class="device-monitor-grid">
			<DeviceCard
				v-for="(device, index) in displayList"
				:key="device.WorkCenterId || index"
				:device="device"
			/>
		</view>
		<view v-else class="device-monitor-empty">暂无数据</view>
	</view>
</template>

<script>
	import DeviceCard from './DeviceCard.vue'
	import deviceMonitorMixin from './deviceMonitorMixin.js'

	export default {
		name: 'DeviceMonitorDefault',
		components: {
			DeviceCard
		},
		mixins: [deviceMonitorMixin]
	}
</script>

<style>
	@import './deviceMonitorPanel.css';

	.device-monitor-grid {
		display: flex;
		flex-wrap: wrap;
		margin-top: 54px;
		position: relative;
		margin-bottom: 6px;
		overflow: hidden;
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
</style>
