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

	.device-monitor-default.device-monitor-panel {
		overflow: hidden;
		min-height: 0;
		padding-bottom: 20px;
	}

	.device-monitor-grid {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-wrap: wrap;
		align-content: flex-start;
		margin-top: 48px;
		margin-bottom: 0;
		position: relative;
		overflow: hidden;
		box-sizing: border-box;
	}

	/* uni-app 组件外层也占满格子，避免电视 WebView 按内容撑高；margin 4px 保持一行 6 个 */
	.device-monitor-grid > view,
	.device-monitor-grid > * {
		width: calc((100% - 48px) / 6);
		height: calc((100% - 32px) / 4);
		box-sizing: border-box;
		padding: 0;
		margin: 4px;
		min-height: 0;
		overflow: hidden;
	}

	.device-monitor-default .device-card {
		margin: 4px !important;
		min-height: 0 !important;
		padding: 8px 10px 6px 14px;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}

	.device-monitor-grid > * .device-card {
		width: 100% !important;
		height: 100% !important;
		margin: 0 !important;
	}

	.device-monitor-grid > .device-card {
		width: calc((100% - 48px) / 6) !important;
		height: calc((100% - 32px) / 4) !important;
		margin: 4px !important;
	}

	.device-monitor-default .device-card-body {
		flex: 1;
		min-height: 0;
		overflow: hidden;
	}

	.device-monitor-default .device-card-body .detail-item {
		line-height: 22px;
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
