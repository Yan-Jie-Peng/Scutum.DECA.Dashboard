<template>
	<component
		:is="layoutComp"
		:device-list="deviceList"
		:state-counts="stateCounts"
	/>
</template>

<script>
	import DeviceMonitorDefault from './DeviceMonitorDefault.vue'
	import DeviceMonitorChongYa from './DeviceMonitorChongYa.vue'

	// 与 qualityBoard2 / headerBoard 对齐
	const CHONGYA_CODES = ['35110100']

	export default {
		name: 'DeviceMonitorHost',
		components: {
			DeviceMonitorDefault,
			DeviceMonitorChongYa
		},
		props: {
			areaCode: {
				type: String,
				default: ''
			},
			boardName: {
				type: String,
				default: ''
			},
			deviceList: {
				type: Array,
				default: () => []
			},
			stateCounts: {
				type: Object,
				default: () => ({})
			}
		},
		computed: {
			layoutComp() {
				const codes = (this.areaCode || '').split(',').map(s => s.trim()).filter(Boolean)
				const isChongYa =
					this.boardName === 'ChongYaDevice' 
				return isChongYa ? 'DeviceMonitorChongYa' : 'DeviceMonitorDefault'
			}
		}
	}
</script>
