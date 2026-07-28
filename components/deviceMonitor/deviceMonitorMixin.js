/**
 * 设备监控布局公共逻辑：状态汇总、分页轮播
 */
export default {
	props: {
		deviceList: {
			type: Array,
			default: () => []
		},
		stateCounts: {
			type: Object,
			default: () => ({})
		}
	},
	data() {
		return {
			startIndex: 0,
			visibleNum: 24,
			intervalDevice: 10 * 1000,
			timer: null,
			rollingStarted: false
		}
	},
	computed: {
		state_3010_len() {
			return this.stateCounts[3010] || this.stateCounts['3010'] || 0
		},
		state_3020_len() {
			return this.stateCounts[3020] || this.stateCounts['3020'] || 0
		},
		state_3030_len() {
			return this.stateCounts[3030] || this.stateCounts['3030'] || 0
		},
		state_3040_len() {
			return this.stateCounts[3040] || this.stateCounts['3040'] || 0
		},
		state_3050_len() {
			return this.stateCounts[3050] || this.stateCounts['3050'] || 0
		},
		state_3060_len() {
			return this.stateCounts[3060] || this.stateCounts['3060'] || 0
		},
		displayList() {
			const len = this.deviceList.length
			if (len <= this.visibleNum) {
				return this.deviceList
			}
			const result = []
			for (let i = 0; i < this.visibleNum; i++) {
				const targetIndex = (this.startIndex + i) % len
				result.push(this.deviceList[targetIndex])
			}
			return result
		}
	},
	watch: {
		deviceList: {
			immediate: true,
			handler(list) {
				if (!this.rollingStarted && list && list.length > this.visibleNum) {
					this.rollingStarted = true
					this.startDeviceRolling()
				}
			}
		}
	},
	beforeDestroy() {
		this.stopDeviceRolling()
	},
	methods: {
		startDeviceRolling() {
			if (this.timer) {
				clearInterval(this.timer)
			}
			this.timer = setInterval(() => {
				if (this.startIndex + this.visibleNum >= this.deviceList.length) {
					this.startIndex = 0
				} else {
					this.startIndex += this.visibleNum
				}
			}, this.intervalDevice)
		},
		stopDeviceRolling() {
			if (this.timer) {
				clearInterval(this.timer)
				this.timer = null
			}
		}
	}
}
