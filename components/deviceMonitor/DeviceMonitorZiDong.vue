<template>
	<!-- 自动机车间设备监控：按现场平面工位排布 -->
	<view class="kpi-card device-monitor-panel device-monitor-zidong" style="justify-content: flex-start;margin-bottom: 0px;">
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

		<view v-if="hasDevices" class="zidong-floor">
			<template v-for="(block, bi) in floorBlocks">
				<view v-if="block.type === 'aisle'" :key="'aisle-' + bi" class="zidong-aisle">
					<view class="zidong-aisle-bar"></view>
					<view class="zidong-aisle-gap"></view>
					<view class="zidong-aisle-bar"></view>
				</view>
				<view v-else :key="block.key" class="zidong-row" :class="'zidong-row-' + block.key">
					<view class="zidong-slots">
						<view
							v-for="(slot, si) in block.slots"
							:key="block.key + '-' + si"
							class="zidong-slot"
							:class="{
								gap: slot == null,
								stack: isStack(slot)
							}"
						>
							<!-- 叠机：上 _2 / 下 _1 -->
							<view v-if="isStack(slot)" class="zidong-stack">
								<view
									v-for="(sub, subi) in slot"
									:key="block.key + '-' + si + '-' + sub"
									class="zidong-stack-item"
								>
									<DeviceCard
										v-if="deviceMap[sub]"
										:device="deviceMap[sub]"
										:chongya="true"
										:zidong="true"
										:zidong-stack="true"
									/>
									<view v-else class="zidong-slot-placeholder">
										<text>{{ formatApLabel(sub) }}</text>
									</view>
								</view>
							</view>
							<!-- 单机 -->
							<template v-else-if="slot != null">
								<DeviceCard
									v-if="deviceMap[slot]"
									:device="deviceMap[slot]"
									:chongya="true"
									:zidong="true"
								/>
								<view v-else class="zidong-slot-placeholder">
									<text>{{ formatApLabel(slot) }}</text>
								</view>
							</template>
						</view>
					</view>
				</view>
			</template>
		</view>
		<view v-else class="device-monitor-empty">暂无数据</view>
	</view>
</template>

<script>
	import DeviceCard from './DeviceCard.vue'
	import deviceMonitorMixin from './deviceMonitorMixin.js'

	// null = 留白；字符串 = 单机 key；数组 = 叠机 [上, 下]
	// 统一 16 列，保证每行卡片宽度一致
	const FLOOR_BLOCKS = [
		{
			key: 'A',
			// 55 对齐 B 行 66；29 对齐 B 行 50_2
			slots: [null, null, null, null, null, null, '55', null, null, '29', '11', '19', '20', '08', '10', '01']
		},
		{ type: 'aisle' },
		{
			key: 'B',
			// 68 与 C 行 41 同列
			slots: [
				null,
				null,
				null,
				null,
				'68',
				'67',
				'66',
				null,
				['37_2', '37_1'],
				['50_2', '50_1'],
				['28_2', '28_1'],
				['23_2', '23_1'],
				['65_2', '65_1'],
				['22_2', '22_1'],
				['33_2', '33_1'],
				['27_2', '27_1']
			]
		},
		{
			key: 'C',
			slots: [
				null,
				null,
				'17',
				null,
				'41',
				'56',
				'53',
				'45',
				'39',
				'34',
				'32',
				'63',
				'61',
				['69_2', '69_1'],
				null,
				null
			]
		},
		{ type: 'aisle' },
		{
			key: 'D',
			slots: [
				'46',
				'52',
				'30',
				'26',
				'03',
				'04',
				'59',
				'60',
				'64',
				'42',
				['51_2', '51_1'],
				['31_2', '31_1'],
				'43',
				'44',
				'09',
				'57'
			]
		},
		{
			key: 'E',
			slots: ['54', '58', null, null, '24', '14', null, null, '47', '48', '49', null, null, null, null, null]
		}
	]

	function collectStationKeys(blocks) {
		const keys = []
		blocks.forEach(block => {
			if (block.type === 'aisle' || !block.slots) {
				return
			}
			block.slots.forEach(s => {
				if (Array.isArray(s)) {
					s.forEach(sub => keys.push(sub))
				} else if (s != null) {
					keys.push(s)
				}
			})
		})
		return keys
	}

	const STATION_KEYS = collectStationKeys(FLOOR_BLOCKS)

	/** 布局 key 规范化：8/'8'/'08'/'059' → '08'/'59'；'51_2' → '51_2' */
	function normalizeSlotKey(slot) {
		if (slot == null) {
			return null
		}
		const s = String(slot)
		if (s.indexOf('_') > -1) {
			const parts = s.split('_')
			const main = (parts[0].replace(/^0+/, '') || '0').padStart(2, '0')
			return main + '_' + parts[1]
		}
		return (s.replace(/^0+/, '') || '0').padStart(2, '0')
	}

	/**
	 * 按 WorkCenterCode 解析机号 key
	 * AP01 / AP59 / AP22_1 → '01' / '59' / '22_1'
	 */
	function parseApCodeKey(code) {
		const text = String(code || '').toUpperCase().trim()
		const m = text.match(/^AP(\d{1,3}(?:_\d+)?)$/)
		if (!m) {
			return null
		}
		return normalizeSlotKey(m[1])
	}

	function findDeviceByStation(list, slotKey) {
		const key = normalizeSlotKey(slotKey)
		if (!key) {
			return null
		}
		return (
			list.find(d => {
				const code = (d && (d.WorkCenterCode || d.EqCode)) || ''
				return parseApCodeKey(code) === key
			}) || null
		)
	}

	function formatApLabel(slotKey) {
		const key = normalizeSlotKey(slotKey)
		return key ? 'AP-' + key + '#' : ''
	}

	function isStack(slot) {
		return Array.isArray(slot)
	}

	export default {
		name: 'DeviceMonitorZiDong',
		components: {
			DeviceCard
		},
		mixins: [deviceMonitorMixin],
		data() {
			return {
				rollingStarted: true,
				floorBlocks: FLOOR_BLOCKS
			}
		},
		computed: {
			hasDevices() {
				return Array.isArray(this.deviceList) && this.deviceList.length > 0
			},
			deviceMap() {
				const map = {}
				const list = this.deviceList || []
				STATION_KEYS.forEach(k => {
					const key = normalizeSlotKey(k)
					const device = findDeviceByStation(list, key)
					map[k] = device
					map[key] = device
				})
				return map
			}
		},
		methods: {
			isStack,
			formatApLabel,
			normalizeSlotKey
		}
	}
</script>

<style>
	@import './deviceMonitorPanel.css';

	.device-monitor-zidong .zidong-floor {
		margin-top: 48px;
		padding: 0 4px 4px;
		flex: 1;
		display: flex;
		flex-direction: column;
		min-height: 0;
		box-sizing: border-box;
	}

	.device-monitor-zidong .zidong-row {
		display: flex;
		align-items: stretch;
		margin-bottom: 10px;
		flex: 1.1;
		min-height: 0;
	}
	.device-monitor-zidong  .zidong-row-A,.device-monitor-zidong  .zidong-row-E{
		flex: 0.7
}
	.device-monitor-zidong .zidong-slots {
		flex: 1;
		display: flex;
		align-items: stretch;
		gap: 8px;
		min-width: 0;
		min-height: 0;
	}

	.device-monitor-zidong .zidong-slot {
		flex: 0 0 calc((100% - 120px) / 16);
		max-width: calc((100% - 120px) / 16);
		min-width: 0;
		min-height: 0;
		display: flex;
		box-sizing: border-box;
	}

	.device-monitor-zidong .zidong-slot.gap {
		visibility: hidden;
		pointer-events: none;
	}

	.device-monitor-zidong .zidong-stack {
		flex: 1;
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 2px;
		min-height: 0;
	}

	.device-monitor-zidong .zidong-stack-item {
		flex: 1;
		min-height: 0;
		display: flex;
	}

	.device-monitor-zidong .zidong-slot .device-card {
		width: 100% !important;
		margin: 0 !important;
		height: 100%;
		min-height: 0;
		padding: 8px 4px 4px 9px;
	}

	.device-monitor-zidong .zidong-slot.stack .device-card {
		padding: 4px 2px 2px 10px;
	}

	.device-monitor-zidong .zidong-slot .device-card-bg {
		left: 10px;
		top: 8px;
		right: 10px;
		bottom: 8px;
	}

	.device-monitor-zidong .zidong-slot.stack .device-card-bg {
		left: 6px;
		top: 4px;
		right: 6px;
		bottom: 4px;
	}

	.device-monitor-zidong .zidong-slot .device-card-code,
	.device-monitor-zidong .zidong-slot .device-card-oee,
	.device-monitor-zidong .zidong-slot.stack .device-card-code,
	.device-monitor-zidong .zidong-slot.stack .device-card-oee,
	.device-monitor-zidong .zidong-slot .detail-item-text1,
	.device-monitor-zidong .zidong-slot .detail-item-text2,
	.device-monitor-zidong .zidong-slot.stack .detail-item-text1,
	.device-monitor-zidong .zidong-slot.stack .detail-item-text2 {
		font-size: 12px;
	}

	.device-monitor-zidong .zidong-slot .device-card-body .detail-item {
		line-height: 28px;
	}

	.device-monitor-zidong .zidong-slot.stack .device-card-body .detail-item {
		line-height:17px;
	}

	.device-monitor-zidong .zidong-slot-placeholder {
		width: 100%;
		height: 100%;
		min-height: 0;
		border: 1px dashed #c5c5c5;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		font-size: 12px;
		opacity: 0.5;
	}

	.device-monitor-zidong .zidong-aisle {
		flex: none;
		padding: 5px 0 5px;
	}

	.device-monitor-zidong .zidong-aisle-bar {
		height: 8px;
		margin: 0;
		border-radius: 4px;
		background: rgba(215, 162, 17, 0.6);
	}

	.device-monitor-zidong .zidong-aisle-gap {
		height: 22px;
		/* 与看板最外层大背景一致：浅色 #edf3fa / 深色 #0b1120 */
		background: #edf3fa;
	}

	.screen-wrapper-1 .device-monitor-zidong .zidong-aisle-gap {
		background: #0b1120;
	}

	.device-monitor-zidong .state-num-container {
		position: absolute;
		left: 124px;
		top: 18px;
		display: flex;
		z-index: 2;
	}

	.device-monitor-zidong .state-num-item {
		position: relative;
		margin-right: 22px;
		font-size: 16px;
	}

	.device-monitor-zidong .state-num-item:before {
		position: absolute;
		content: '';
		width: 10px;
		top: 8px;
		bottom: 6px;
		left: -15px;
		border-radius: 16px;
	}

	.device-monitor-zidong .state-num-item-3010:before {
		background-color: #388dff;
	}

	.device-monitor-zidong .state-num-item-3020:before {
		background-color: #10b981;
	}

	.device-monitor-zidong .state-num-item-3030:before {
		background-color: #ef4444;
	}

	.device-monitor-zidong .state-num-item-3040:before {
		background-color: #9aa7ba;
	}

	.device-monitor-zidong .state-num-item-3050:before {
		background-color: #f59e0b;
	}

	.device-monitor-zidong .state-num-item-3060:before {
		background-color: #8b5cf6;
	}

	.screen-wrapper-1 .device-monitor-zidong .zidong-slot-placeholder {
		border-color: #555;
	}
</style>
