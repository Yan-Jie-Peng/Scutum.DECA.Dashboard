<template>
	<!-- 冲压车间设备监控：按现场平面工位排布 -->
	<view class="kpi-card device-monitor-panel device-monitor-chongya" style="justify-content: flex-start;margin-bottom: 0px;">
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

		<view v-if="hasDevices" class="chongya-floor">
			<!-- 第1、2行 -->
			<view
				v-for="(row, ri) in topRows"
				:key="'top-' + ri"
				class="chongya-row"
			>
				<view
					v-for="(slot, si) in row"
					:key="'t-' + ri + '-' + si"
					class="chongya-slot"
					:class="{ gap: slot == null }"
				>
					<DeviceCard v-if="slot != null && deviceMap[slot]" :device="deviceMap[slot]" :chongya="true" />
					<view v-else-if="slot != null" class="chongya-slot-placeholder">
						<text>MS-{{ padStation(slot) }}#</text>
					</view>
				</view>
			</view>

			<!-- 过道：两条黄色长条，中间浅灰底 -->
			<view class="chongya-aisle">
				<view class="chongya-aisle-bar"></view>
				<view class="chongya-aisle-gap"></view>
				<view class="chongya-aisle-bar"></view>
			</view>

			<!-- 第3行：2、1 | 空 | 20、19 -->
			<view class="chongya-row chongya-row-bottom">
				<view
					v-for="(slot, si) in bottomRow"
					:key="'b-' + si"
					class="chongya-slot"
					:class="[
						{ gap: slot == null },
						(slot === 2 || slot === 1) ? 'station-shift-right' : '',
						(slot === 20 || slot === 19) ? 'station-shift-left' : ''
					]"
				>
					<DeviceCard
						v-if="slot != null && deviceMap[slot]"
						:device="deviceMap[slot]"
						:wide="true"
						:chongya="true"
					/>
					<view v-else-if="slot != null" class="chongya-slot-placeholder">
						<text>MS-{{ padStation(slot) }}#</text>
					</view>
				</view>
			</view>
		</view>
		<view v-else class="device-monitor-empty">暂无数据</view>
	</view>
</template>

<script>
	import DeviceCard from './DeviceCard.vue'
	import deviceMonitorMixin from './deviceMonitorMixin.js'

	// null = 留白占位
	const TOP_ROWS = [
		[11, null, 12, 13, 14, 15, 16, 17, 18],
		[10, null, 9, 8, 7, 6, 5, 4, 3]
	]
	// 底行相对上排大致对齐：2/1 在左侧组，20/19 在右侧组，中间留空
	const BOTTOM_ROW = [null, null, 2, 1, null, 20, 19, null, null]

	const STATION_NOS = [11, 12, 13, 14, 15, 16, 17, 18, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 20, 19]

	function padStation(n) {
		return String(n).padStart(2, '0')
	}

	function getDeviceCode(device) {
		return (device && (device.EqCode || device.WorkCenterCode || '')) + ''
	}

	function findDeviceByStation(list, stationNo) {
		const key = padStation(stationNo)
		const token = 'MS-' + key + '#'
		const exact = list.find(d => getDeviceCode(d).toUpperCase().indexOf(token) > -1)
		if (exact) {
			return exact
		}
		// 兜底：解析 MS-数字#，避免 1 误匹配 11
		return list.find(d => {
			const m = getDeviceCode(d).match(/MS-(\d+)#/i)
			return m && String(m[1]).padStart(2, '0') === key
		}) || null
	}

	export default {
		name: 'DeviceMonitorChongYa',
		components: {
			DeviceCard
		},
		mixins: [deviceMonitorMixin],
		data() {
			return {
				// 冲压固定工位，不轮播
				rollingStarted: true,
				topRows: TOP_ROWS,
				bottomRow: BOTTOM_ROW
			}
		},
		computed: {
			hasDevices() {
				return Array.isArray(this.deviceList) && this.deviceList.length > 0
			},
			deviceMap() {
				const map = {}
				const list = this.deviceList || []
				STATION_NOS.forEach(n => {
					map[n] = findDeviceByStation(list, n)
				})
				return map
			}
		},
		methods: {
			padStation
		}
	}
</script>

<style>
	@import './deviceMonitorPanel.css';

	.device-monitor-chongya .chongya-floor {
		margin-top: 54px;
		padding: 0 4px 6px;
		flex: 1;
		display: flex;
		flex-direction: column;
		min-height: 0;
		box-sizing: border-box;
	}

	.device-monitor-chongya .chongya-row {
		display: grid;
		/* 第2列为11/10与12/9之间的留白，明显窄于设备列 */
		grid-template-columns: 1fr 56px 1fr 1fr 1fr 1fr 1fr 1fr 1fr;
		gap: 10px;
		margin-bottom: 10px;
		flex: none;
		min-height: 0;
	}

	/* 底行：1/2/19/20 列略加宽 */
	.device-monitor-chongya .chongya-row-bottom {
		grid-template-columns: 0.6fr 52px 1.15fr 1.15fr 0.6fr 1.15fr 1.15fr 0.6fr 0.6fr;
	}

	/* 第1行与第2行之间多留一点空白 */
	.device-monitor-chongya .chongya-floor > .chongya-row:first-child {
		margin-bottom: 30px;
	}

	.device-monitor-chongya .chongya-slot {
		min-width: 0;
		min-height: 0;
		display: flex;
	}

	.device-monitor-chongya .chongya-slot.gap {
		visibility: hidden;
		pointer-events: none;
	}

	/* 底行微调：1/2 右移，19/20 左移 */
	.device-monitor-chongya .chongya-slot.station-shift-right .device-card,
	.device-monitor-chongya .chongya-slot.station-shift-right .chongya-slot-placeholder {
		transform: translateX(56px);
	}

	.device-monitor-chongya .chongya-slot.station-shift-left .device-card,
	.device-monitor-chongya .chongya-slot.station-shift-left .chongya-slot-placeholder {
		transform: translateX(-56px);
	}

	.device-monitor-chongya .chongya-slot .device-card {
		width: 100% !important;
		margin: 0 !important;
		height: 172px;
		min-height: 172px;
		padding: 18px 6px 4px 20px;
	}

	.device-monitor-chongya .chongya-slot .device-card-bg {
		left: 18px;
		top: 12px;
		right: 18px;
		bottom: 12px;
	}

	.device-monitor-chongya .chongya-slot .device-card-code,
	.device-monitor-chongya .chongya-slot .device-card-oee {
		font-size: 16px;
	}

	.device-monitor-chongya .chongya-slot .device-card-body .detail-item {
		line-height: 36px;
	}

	.device-monitor-chongya .chongya-slot .detail-item-text1,
	.device-monitor-chongya .chongya-slot .detail-item-text2 {
		font-size: 16px;
	}

	.device-monitor-chongya .chongya-slot-placeholder {
		width: 100%;
		height: 172px;
		min-height: 172px;
		border: 1px dashed #c5c5c5;
		border-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0.45;
		font-size: 12px;
		box-sizing: border-box;
	}

	.device-monitor-chongya .chongya-aisle {
		flex: none;
		padding: 16px 0 22px;
	}

	.device-monitor-chongya .chongya-aisle-bar {
		height: 8px;
		margin: 0;
		border-radius: 4px;
		background: rgba(215, 162, 17, 0.6);
	}

	.device-monitor-chongya .chongya-aisle-gap {
		height: 42px;
		/* 与看板最外层大背景一致：浅色 #edf3fa / 深色 #0b1120 */
		background: #edf3fa;
	}

	.screen-wrapper-1 .device-monitor-chongya .chongya-aisle-gap {
		background: #0b1120;
	}

	.device-monitor-chongya .state-num-container {
		position: absolute;
		left: 124px;
		top: 18px;
		display: flex;
		z-index: 2;
	}

	.device-monitor-chongya .state-num-item {
		position: relative;
		margin-right: 22px;
		font-size: 16px;
	}

	.device-monitor-chongya .state-num-item:before {
		position: absolute;
		content: '';
		width: 10px;
		top: 8px;
		bottom: 6px;
		left: -15px;
		border-radius: 16px;
	}

	.device-monitor-chongya .state-num-item-3010:before {
		background-color: #388dff;
	}

	.device-monitor-chongya .state-num-item-3020:before {
		background-color: #10b981;
	}

	.device-monitor-chongya .state-num-item-3030:before {
		background-color: #ef4444;
	}

	.device-monitor-chongya .state-num-item-3040:before {
		background-color: #9aa7ba;
	}

	.device-monitor-chongya .state-num-item-3050:before {
		background-color: #f59e0b;
	}

	.device-monitor-chongya .state-num-item-3060:before {
		background-color: #8b5cf6;
	}
</style>
