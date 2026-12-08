<template>
	<!-- 注塑车间设备监控：按现场平面工位排布 -->
	<view class="kpi-card device-monitor-panel device-monitor-zhusu" style="justify-content: flex-start;margin-bottom: 0px;">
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

		<view v-if="hasDevices" class="zhusu-floor">
			<template v-for="(block, bi) in floorBlocks">
				<view v-if="block.type === 'aisle'" :key="'aisle-' + bi" class="zhusu-aisle">
					<view class="zhusu-aisle-bar"></view>
					<view class="zhusu-aisle-gap"></view>
					<view class="zhusu-aisle-bar"></view>
				</view>
				<view v-else :key="block.key" class="zhusu-row" :class="'zhusu-row-' + block.key">
					<template v-for="(slot, si) in block.slots">
						<!-- 双机占 N 列居中（如 29/28 占 3 列） -->
						<view
							v-if="isPairSlot(slot)"
							:key="block.key + '-pair-' + si"
							class="zhusu-pair"
							:style="{ gridColumn: 'span ' + (slot.span || 3) }"
						>
							<view
								v-for="(pk, pi) in slot.keys"
								:key="block.key + '-pair-' + si + '-' + pk"
								class="zhusu-slot"
							>
								<DeviceCard
									v-if="deviceMap[pk]"
									:device="deviceMap[pk]"
									:chongya="true"
									:zhusu="true"
								/>
								<view v-else class="zhusu-slot-placeholder">
									<text>{{ formatPiLabel(pk) }}</text>
								</view>
							</view>
						</view>
						<view
							v-else
							:key="block.key + '-' + si"
							class="zhusu-slot"
							:class="{ gap: slot == null }"
						>
							<template v-if="slot != null">
								<DeviceCard
									v-if="deviceMap[slot]"
									:device="deviceMap[slot]"
									:chongya="true"
									:zhusu="true"
								/>
								<view v-else class="zhusu-slot-placeholder">
									<text>{{ formatPiLabel(slot) }}</text>
								</view>
							</template>
						</view>
					</template>
				</view>
			</template>
		</view>
		<view v-else class="device-monitor-empty">暂无数据</view>
	</view>
</template>

<script>
import DeviceCard from './DeviceCard.vue'
import deviceMonitorMixin from './deviceMonitorMixin.js'

// null = 留白；字符串 = 机号 key；{ type:'pair', keys, span } = 多列居中双机
// 列数统一 13（pair.span 计入列宽）
const FLOOR_BLOCKS = [
  {
    key: 'R1',
    // 11 10 9 8 7 6 | 5 4 3 2 | 1
    slots: ['11', '10', '09', '08', '07', '06', null, '05', '04', '03', '02', null, '01']
  },
  { type: 'aisle' },
  {
    key: 'R2',
    // 24…12 满 13 列
    slots: ['24', '23', '22', '21', '20', '19', '18', '17', '16', '15', '14', '13', '12']
  },
  { type: 'aisle' },
  {
    key: 'R3',
    // 29/28 占 3 列居中 | 27 26 25 A3 31 30 A2 | 右侧留白
    slots: [
      { type: 'pair', keys: ['29', '28'], span: 3 },
      '27',
      '26',
      '25',
      'A3',
      '31',
      '30',
      'A2',
      null,
      null,
      null
    ]
  }
]

function isPairSlot(slot) {
  return !!(slot && typeof slot === 'object' && slot.type === 'pair' && Array.isArray(slot.keys))
}

function collectStationKeys(blocks) {
  const keys = []
  blocks.forEach(b => {
    if (!b.slots) {
      return
    }
    b.slots.forEach(s => {
      if (isPairSlot(s)) {
        s.keys.forEach(k => keys.push(k))
      } else if (s != null) {
        keys.push(s)
      }
    })
  })
  return keys
}

const STATION_KEYS = collectStationKeys(FLOOR_BLOCKS)

/** 规范化机号：1/'1'/'01' → '01'；A2/a2 → 'A2' */
function normalizeSlotKey(slot) {
  if (slot == null) {
    return null
  }
  const s = String(slot).toUpperCase().trim()
  if (/^A[23]$/.test(s)) {
    return s
  }
  const digits = s.replace(/^0+/, '') || '0'
  if (!/^\d+$/.test(digits)) {
    return s
  }
  return digits.padStart(2, '0')
}

/**
 * 从编码/名称解析 PI 机号
 * PI01 / PI-01 / PI-01# 台中精机 / PIA2 / PI-A2# → '01' / 'A2'
 * 先匹配 A2/A3，避免名称里的字母机被数字误伤
 */
function parsePiKey(raw) {
  const text = String(raw || '').toUpperCase().trim()
  if (!text) {
    return null
  }
  const a = text.match(/PI[-_]?([A][23])(?:#|\b|$)/)
  if (a) {
    return a[1]
  }
  const n = text.match(/PI[-_]?(\d{1,2})(?:#|\b|$)/)
  if (!n) {
    return null
  }
  return normalizeSlotKey(n[1])
}

/**
 * A2/A3 与数字机号隔离：名称已标明 A2/A3 的设备不占用 30/31 等数字工位
 * （现场常见 Code=PI31 但 Name=PI-A3# 的冲突）
 */
function findDeviceByStation(list, slotKey) {
  const key = normalizeSlotKey(slotKey)
  if (!key) {
    return null
  }
  const isAlpha = /^A[23]$/.test(key)
  return (
    list.find(d => {
      const codeKey = parsePiKey(d && (d.WorkCenterCode || d.EqCode))
      const nameKey = parsePiKey(d && d.WorkCenterName)
      if (isAlpha) {
        return nameKey === key || codeKey === key
      }
      // 数字工位：名称是 A2/A3 则跳过，留给字母工位
      if (/^A[23]$/.test(nameKey)) {
        return false
      }
      return codeKey === key || nameKey === key
    }) || null
  )
}

function formatPiLabel(slotKey) {
  const key = normalizeSlotKey(slotKey)
  if (!key) {
    return ''
  }
  if (/^A[23]$/.test(key)) {
    return 'PI-' + key + '#'
  }
  return 'PI-' + key + '#'
}

export default {
  name: 'DeviceMonitorZhuSu',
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
    isPairSlot,
    formatPiLabel,
    normalizeSlotKey
  }
}
</script>

<style>
	@import './deviceMonitorPanel.css';

	.device-monitor-zhusu .zhusu-floor {
		margin-top: 48px;
		padding: 0 4px 6px;
		flex: 1;
		display: flex;
		flex-direction: column;
		min-height: 0;
		box-sizing: border-box;
	}

	.device-monitor-zhusu .zhusu-row {
		flex: 1;
		min-height: 0;
		display: grid;
		grid-template-columns: repeat(13, 1fr);
		gap: 8px;
		margin-bottom: 0;
	}

	.device-monitor-zhusu .zhusu-slot {
		min-width: 0;
		min-height: 0;
		display: flex;
	}

	.device-monitor-zhusu .zhusu-slot.gap {
		visibility: hidden;
		pointer-events: none;
	}

	/* 29/28：占 3 列，两卡居中 → 相对原左对齐约右移半格 */
	.device-monitor-zhusu .zhusu-pair {
		min-width: 0;
		min-height: 0;
		display: flex;
		align-items: stretch;
		justify-content: center;
		gap: 8px;
		box-sizing: border-box;
	}

	.device-monitor-zhusu .zhusu-pair .zhusu-slot {
		/* 单卡宽度 ≈ 1 列（三列宽的 1/3），两卡居中即各右移约半格 */
		flex: 0 0 calc((100% - 8px) / 3);
		max-width: calc((100% - 8px) / 3);
	}

	.device-monitor-zhusu .zhusu-slot .device-card {
		width: 100% !important;
		margin: 0 !important;
		height: 100%;
		min-height: 0;
		padding: 6px 2px 2px 8px;
	}

	.device-monitor-zhusu .zhusu-slot .device-card-bg {
		left: 6px;
		top: 4px;
		right: 6px;
		bottom: 4px;
	}

	.device-monitor-zhusu .zhusu-slot-placeholder {
		width: 100%;
		height: 100%;
		min-height: 0;
		border: 1px dashed #c5c5c5;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		font-size: 14px;
		opacity: 0.5;
	}

	.device-monitor-zhusu .zhusu-aisle {
		flex: none;
		padding: 8px 0 10px;
	}

	.device-monitor-zhusu .zhusu-aisle-bar {
		height: 8px;
		margin: 0;
		border-radius: 4px;
		background: rgba(215, 162, 17, 0.6);
	}

	.device-monitor-zhusu .zhusu-aisle-gap {
		height: 18px;
		background: #edf3fa;
	}

	.screen-wrapper-1 .device-monitor-zhusu .zhusu-aisle-gap {
		background: #0b1120;
	}

	.device-monitor-zhusu .state-num-container {
		position: absolute;
		left: 124px;
		top: 18px;
		display: flex;
		z-index: 2;
	}

	.device-monitor-zhusu .state-num-item {
		position: relative;
		margin-right: 22px;
		font-size: 16px;
	}

	.device-monitor-zhusu .state-num-item:before {
		position: absolute;
		content: '';
		width: 10px;
		top: 8px;
		bottom: 6px;
		left: -15px;
		border-radius: 16px;
	}

	.device-monitor-zhusu .state-num-item-3010:before {
		background-color: #388dff;
	}

	.device-monitor-zhusu .state-num-item-3020:before {
		background-color: #10b981;
	}

	.device-monitor-zhusu .state-num-item-3030:before {
		background-color: #ef4444;
	}

	.device-monitor-zhusu .state-num-item-3040:before {
		background-color: #9aa7ba;
	}

	.device-monitor-zhusu .state-num-item-3050:before {
		background-color: #f59e0b;
	}

	.device-monitor-zhusu .state-num-item-3060:before {
		background-color: #8b5cf6;
	}

	.screen-wrapper-1 .device-monitor-zhusu .zhusu-slot-placeholder {
		border-color: #555;
	}
</style>
