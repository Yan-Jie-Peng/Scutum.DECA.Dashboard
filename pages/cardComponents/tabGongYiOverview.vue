<template>
	<view class="container-out"  style="color: #fff">
		<view class="table-out" v-show="DataList1.length>0">
			<view class="table-head" >
				<view class="table-col" style="width:32%">{{$t('Message.Equipment_ParamName')}}</view>
				<view class="table-col" style="width:17%">{{$t('Message.Equipment_Max')}}</view>
				<view class="table-col" style="width:17%">{{$t('Message.Equipment_Min')}}</view>
				<view class="table-col" style="width:17%">{{$t('Message.Equipment_Average')}}</view>
				<view class="table-col" style="width:17%">{{$t('Message.Equipment_Current')}}</view>
			</view>
			<view class="table-body" >
				<view class="table-row" v-for="item,index in DataList1" :key="index" >
					<view class="table-col" style="width:32%">{{$i18n.locale=='en'?item.Memo:item.ParamName}}</view>
					<view class="table-col" style="width:17%">{{fixed2(item.MaxValue)}}</view>
					<view class="table-col" style="width:17%">{{fixed2(item.MinValue)}}</view>
					<view class="table-col" style="width:17%">{{fixed2(item.AverageValue)}}</view>
					<view class="table-col" style="width:17%">{{getLastest(item)}}</view>
				</view>
			</view>
		</view>
		<view v-show="DataList1.length==0" class="noList" style="font-size: 30px;color: #fff;text-align: center;padding-top: 200px;">
			{{$t('Message.Equipment_NoData')}}
		</view>
		<uni-popup ref="popup" type="message">
			<uni-popup-message :type="type" :message="message"></uni-popup-message>
		</uni-popup>
	</view>
</template>

<script>
	import moment from '@/common/js/moment.js'
	export default {
		data() {
			return {
				message: "",
				type: '',
				safeAreaInsets_bottom: 0,
				CycleCount: "",
				DataList: [],
				DataList1: [],
				allTagValueGoodObjSelf:{}
			}
		},
		props: {
			EqID: {
				type: String,
				default: function() {
					return ""
				}
			},
			EquipmentName: {
				type: String,
				default: function() {
					return ""
				}
			},
			allTagValueGoodObj: {
				type: Object,
				default: function() {
					return {}
				}
			},
			EquipmentParamTagGongYi: {
				type: Array,
				default: function() {
					return []
				}
			},
		},
		computed: {
			i18n() {
				return this.$t('Service')
			}
		},
		mounted() {
			this.allTagValueGoodObjSelf=this.allTagValueGoodObj
		},
		watch: {
			EquipmentParamTagGongYi(newv) {
				if (newv) {
					this.DataList1 =this.EquipmentParamTagGongYi
				} else {
					return "-"
				}
			},
			allTagValueGoodObj:{
				handler(newv,oldv){
					this.allTagValueGoodObjSelf=newv
				},
				deep:true
			}
		},
		methods: {
			fixed2(val) {
				if (parseFloat(val) != "NaN") {
					return parseFloat(parseFloat(val).toFixed(2))
				} else {
					return val
				}
			},
			getLastest(item) {
				if (item.ParamID) {
					let value = this.allTagValueGoodObj[item.ParamID]
					return value == 0 ? 0 : value && !isNaN(value) ? parseFloat(parseFloat(value).toFixed(2)) : '-'
				}
			},
			getMax(item) {
				let keyName="EquipmentParamCode"
				let arr = this.DataList1.filter(a => {
					return a[keyName] == item[keyName]
				})
				if (arr.length > 0) {
					return parseFloat(parseFloat(arr[0].Max).toFixed(2))
				} else {
					return '-'
				}
			},
			getMin(item) {
				let keyName="EquipmentParamCode"
				let arr = this.DataList1.filter(a => {
					return a[keyName] == item[keyName]
				})
				if (arr.length > 0) {
					return parseFloat(parseFloat(arr[0].Min).toFixed(2))
				} else {
					return '-'
				}
			},
			getAvg(item) {
				let keyName="EquipmentParamCode"
				let arr = this.DataList1.filter(a => {
					return a[keyName] == item[keyName]
				})
				if (arr.length > 0) {
					return parseFloat(parseFloat(arr[0].Avg).toFixed(2))
				} else {
					return '-'
				}
			},
			toGongYiDetail(item) {
				let keyName="EquipmentParamCode"
				let arr = this.DataList1.filter(a => {
					return a[keyName] == item[keyName]
				})
				if (arr.length > 0) {
					uni.navigateTo({
						url: '/pages/equipment/gongYiDetail?TagFullName=' + item.TagFullName + "&ParamName=" + item.EquipmentParamName + "&StartDateTime=" + moment(arr[0].StartDateTime).format('YYYY-MM-DD HH:mm') + "&EndDateTime=" +
							moment(arr[0].EndDateTime).format('YYYY-MM-DD HH:mm')
					});
				}
			},
			loadData() {
				if(!this.EqID){
					return
				}
				// uni.showLoading()
				this.showChart = false
				this.$http.post("/api/EqReport/GetRealProcessData?EqID=" + this.EqID).then(res => {
					uni.hideLoading()
					if (this.$isApiSuccess(res)) {
						let result = this.$getApiData(res)
						this.DataList1 = result ? result : []
					} else {
						this.type = "error";
						var _selft = this;
						this.message = this.$errorMsg(this.$getApiBody(res))
						_selft.$refs.popup.open()
					}
				})
			}
		}
	}
</script>

<style scoped>
	.container-out {
		position: absolute;
		top: 0px;
		bottom: 10px;
		width: calc(100% )
	}

	.table-out {
		background-color: #1c2340;
		border-radius: 8px;
		margin-top: 10px;
		width: 100%;
		position: relative;
		overflow: auto;
		clear: both;
		padding: 10px;
		box-sizing: border-box;
		height: calc(100% - 10px);
	}


	.table-head {
		position: relative;
		color: #fff;
		font-size: 14px;
		font-weight: bold;
		display: flex;
		align-items: center;
	}

	.table-body {
		height: calc(100% - 74px);
		overflow: auto;
	}

	.table-body::-webkit-scrollbar {
		display: none;
	}

	.table-row {
		position: relative;
		display: flex;
		flex-wrap: wrap;
		font-size: 30px;
		align-items: center;
		color: #fff;
	}

	.table-row:after,
	.table-head:after {
		position: absolute;
		left: 0;
		right: 0;
		height: 1px;
		/* content: ""; */
		background-color: #676767;
		bottom: 0;
	}

	.table-col {
		padding: 15px 5px;
		font-size: 30px;
		text-align: center;
		box-sizing: border-box;
		word-break: break-all;
		color: #fff;
	}
	*::-webkit-scrollbar,.table-body::-webkit-scrollbar {/*滚动条整体样式*/
	  width: 15px;     /*高宽分别对应横竖滚动条的尺寸*/
	  height: 15px;
		background-color: #1c2340;
	  display: block;
	
	}
	*::-webkit-scrollbar-thumb ,.table-body::-webkit-scrollbar-thumb {/*滚动条里面小方块*/
		background: #393f60;
	  display: block;
	}
	*::-webkit-scrollbar-thumb:hover,.table-body::-webkit-scrollbar-thumb:hover  {/*滚动条里面小方块*/
		background: #393f60;
	  display: block;
	}
</style>