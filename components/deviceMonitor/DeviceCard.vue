<template>
	<view class="device-card" :class="{ 'device-card--wide': wide, 'device-card--chongya': chongya, 'device-card--zidong': zidong, 'device-card--zidong-stack': zidongStack }" :state="device.EqStatus">
		<image class="device-card-bg" :src="img1" mode="aspectFill"></image>
		<view class="device-card-head">
			<view class="device-card-code">{{ formatEqCode(device) }}</view>
			<view class="device-card-oee">{{ formatOee(device) }}%</view>
		</view>
		<view class="device-card-body">
			<view class="detail-item">
				<template v-if="zidong">
					<view v-if="device.WorkOrderNo" class="detail-item-text2 detail-item-ellipsis">{{ device.WorkOrderNo }}</view>
					<template v-else>
						<view class="detail-item-text1">工单：</view>
						<view class="detail-item-text2">-</view>
					</template>
				</template>
				<template v-else>
					<view class="detail-item-text1">工单：</view>
					<view class="detail-item-text2 detail-item-ellipsis">{{ device.WorkOrderNo || '-' }}</view>
				</template>
			</view>
			<view v-if="!zidong" class="detail-item">
				<view class="detail-item-text1">产品：</view>
				<view class="detail-item-text2 detail-item-ellipsis">{{ device.ProductCode || '-' }}</view>
			</view>
			<view class="detail-item">
				<view class="detail-item-text1">产量：</view>
				<view class="detail-item-text2 detail-item-ellipsis">{{ formatQtyPair(device) }}</view>
			</view>
			<view v-if="!zidongStack" class="detail-item">
				<view class="detail-item-text1">节拍：</view>
				<view class="detail-item-text2">{{ formatCyclePair(device) }}</view>
			</view>
		</view>
	</view>
</template>

<script>
	const img1 = require('@/common/images/eq1.png')
	export default {
		name: 'DeviceCard',
		props: {
			device: {
				type: Object,
				default: () => ({})
			},
			wide: {
				type: Boolean,
				default: false
			},
			chongya: {
				type: Boolean,
				default: false
			},
			zidong: {
				type: Boolean,
				default: false
			},
			zidongStack: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				img1
			}
		},
		methods: {
			formatOee(item) {
				const qty = Number(item.CpltQty || 0)
				const oee = Number(item.Oee || 0)
				if (qty == 0) {
					return 0
				}
				return parseFloat((oee * 100).toFixed(2))
			},
			formatEqCode(item) {
				const code = item.WorkCenterName || item.EqCode || item.WorkCenterCode || '-'
				if (!code || code === '-') {
					return '-'
				}
				return code
			},
			formatQtyPair(item) {
				return this.$safeFormatNumber(item.CpltQty, 0) + ' / ' + this.$safeFormatNumber(item.Qty, 0)
			},
			formatCyclePair(item) {
				const cycle = Number(item.CycleTime || 0)
				const cycle2 = Number(item.StandardTime || 0)
				return parseFloat(cycle.toFixed(1)) + ' / ' + parseFloat(cycle2.toFixed(1))
			}
		}
	}
</script>

<style>
	.device-card {
		position: relative;
		overflow: hidden;
		border: 1px solid #d3d3d3;
		box-sizing: border-box;
		width: calc(100% / 6 - 12px);
		margin-right: 6px;
		margin-left: 6px;
		margin-bottom: 8px;
		padding: 12px 12px 10px 18px;
		border-radius: 10px;
		min-height: 148px;
	}

	.device-card.device-card--wide {
		width: 100% !important;
		margin-left: 0 !important;
		margin-right: 0 !important;
		margin-bottom: 0 !important;
	}

	.device-card-bg {
		position: absolute;
		left: 40px;
		top: 25px;
		right: 40px;
		bottom: 25px;
		width: auto;
		height: auto;
		filter: grayscale(100%);
		opacity: 0.2;
		pointer-events: none;
		z-index: 0;
	}

	.device-card-head,
	.device-card-body {
		position: relative;
		z-index: 1;
	}

	.device-card-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 0;
	}

	.device-card-code {
		font-size: 18px;
		font-weight: 600;
	}

	.device-card-oee {
		font-size: 18px;
		font-weight: normal;
		color: #000;
	}

	.device-card-body .detail-item {
		display: flex;
		align-items: flex-start;
		line-height: 26px;
		margin-bottom: 0;
		min-width: 0;
	}

	.device-card--chongya .device-card-body .detail-item {
		line-height: 30px;
	}

	.screen-wrapper-1 .device-card {
		border: 1px solid #333;
	}

	.screen-wrapper-1 .device-card-bg {
		opacity: 0.1;
	}

	.screen-wrapper-1 .device-card-oee {
		color: #f5f5f5;
	}

	.screen-wrapper-2 .device-card {
		border-top: 1px solid #d3d3d3;
	}

	.screen-wrapper-2 .device-card:after,
	.screen-wrapper-1 .device-card:after {
		display: none;
	}

	.screen-wrapper-2 .device-card:before,
	.screen-wrapper-1 .device-card:before {
		position: absolute;
		content: '';
		width: 8px;
		left: 0;
		top: 0;
		bottom: 0;
		height: 100%;
		background: #000;
		border-radius: 10px 0 0 10px;
		z-index: 2;
	}

	.device-card[state='3010']:before {
		background: #388dff;
	}

	.device-card[state='3020']:before {
		background: #10b981;
	}

	.device-card[state='3030']:before {
		background: #ef4444;
	}

	.device-card[state='3040']:before {
		background: #9aa7ba;
	}

	.device-card[state='3050']:before {
		background: #f59e0b;
	}

	.device-card[state='3060']:before {
		background: #8b5cf6;
	}

	.detail-item-text1 {
		flex: none;
		margin-bottom: 0;
		text-align: left;
		opacity: 0.75;
		white-space: nowrap;
	}

	.detail-item-text2 {
		flex: 1;
		text-align: left;
		word-break: break-all;
		min-width: 0;
	}

	.detail-item-ellipsis {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		word-break: normal;
	}

	.detail-item-text1,
	.detail-item-text2 {
		font-size: 16px;
	}

	/* 自动机车间统一 12px（含生产中心名 WorkCenterName） */
	.device-card--zidong .device-card-code,
	.device-card--zidong .device-card-oee,
	.device-card--zidong .detail-item-text1,
	.device-card--zidong .detail-item-text2 {
		font-size: 12px;
	}

	.device-card--zidong {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		padding-left: 9px;
	}

	.screen-wrapper-2 .device-card.device-card--zidong:before,
	.screen-wrapper-1 .device-card.device-card--zidong:before {
		width: 5px;
	}

	.device-card--zidong .device-card-body {
		flex: 1;
		min-height: 0;
	}

	.device-card--zidong .device-card-body .detail-item {
		line-height: 16px;
	}

	/* 非叠机 */
	.device-card--zidong:not(.device-card--zidong-stack) .device-card-head {
		margin-bottom: 6px;
	}

	.device-card--zidong:not(.device-card--zidong-stack) .device-card-body .detail-item {
		line-height: 24px;
	}
</style>
