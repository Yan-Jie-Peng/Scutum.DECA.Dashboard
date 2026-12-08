<template>
	<view class="device-monitor-host">
		<component
			:is="layoutComp"
			:device-list="deviceList"
			:state-counts="stateCounts"
		/>
	</view>
</template>

<script>
	import DeviceMonitorDefault from './DeviceMonitorDefault.vue'
	import DeviceMonitorChongYa from './DeviceMonitorChongYa.vue'
	import DeviceMonitorZiDong from './DeviceMonitorZiDong.vue'
	import DeviceMonitorZhuSu from './DeviceMonitorZhuSu.vue'

	export default {
		name: 'DeviceMonitorHost',
		components: {
			DeviceMonitorDefault,
			DeviceMonitorChongYa,
			DeviceMonitorZiDong,
			DeviceMonitorZhuSu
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
				if (this.boardName === 'ZhuSuDevice') {
					return 'DeviceMonitorZhuSu'
				}
				return 'DeviceMonitorDefault'
			}
		}
	}
</script>

<style>
	.device-monitor-host {
		flex: 1;
		min-height: 0;
		height: 100%;
		overflow: hidden;
		display: flex;
		flex-direction: column;
	}

	.device-monitor-host > * {
		flex: 1;
		min-height: 0;
		height: 100%;
	}
</style>
