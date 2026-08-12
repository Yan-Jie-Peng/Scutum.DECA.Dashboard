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
	import DeviceMonitorZiDong from './DeviceMonitorZiDong.vue'

	export default {
		name: 'DeviceMonitorHost',
		components: {
			DeviceMonitorDefault,
			DeviceMonitorChongYa,
			DeviceMonitorZiDong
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
				if (this.boardName === 'ChongYaDevice') {
					return 'DeviceMonitorChongYa'
				}
				if (this.boardName === 'ZiDongDevice') {
					return 'DeviceMonitorZiDong'
				}
				return 'DeviceMonitorDefault'
			}
		}
	}
</script>
