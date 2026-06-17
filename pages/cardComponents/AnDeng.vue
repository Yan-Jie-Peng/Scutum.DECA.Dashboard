<template>
  <!-- 安灯概况 -->
  <view class="report-out">
    <view style="position: relative;width: 100%;background-color: #fff;border-radius:10px ;padding-bottom: 10px;">
      <view class="report-title">
        {{cardName}}
      </view>
      <view style="position: relative;width: 100%;height:150px;">
        <l-echart ref="chart_andeng" v-show="dataList.length>0" v-if="shows"></l-echart>
        <view v-show="dataList.length==0&&!loading" class="no-data1">
          {{$t('Message.Equipment_NoData')}}
        </view>
        <view v-show="loading" class="no-data1">
          {{$t('Message.User_Loading')}}
        </view>
      </view>
      <!-- 	<view class="change-time-container" v-if="isCard">
				<view :class="anDengBtn==7?'change-time-item change-time-item-current':'change-time-item'" @click="getAlarmDate(7)">7{{$t("Message.Day")}}</view>
				<view :class="anDengBtn==30?'change-time-item change-time-item-current':'change-time-item'" @click="getAlarmDate(30)">30{{$t("Message.Day")}}</view>
			</view> -->
    </view>
  </view>
</template>

<script>
import moment from "../../common/js/moment.js"
import * as echarts from '@/uni_modules/lime-echart/static/echarts.min'
export default {
  data() {
    return {
      shows: false,
      dataList: [],
      anDengBtn: 7,
      loading: false,
      // 安灯
      optionAndeng: {
        color: ['rgba(139,201,74,1)', 'rgba(255,59,59,1)', 'rgba(54,182,237,1)', 'rgba(254,184,72,1)', 'rgba(138,115,255,1)', '#c9ddee', '#999'],
        tooltip: {
          show: false
        },
        grid: {
          top: 0,
          right: 0,
          containLabel: true,
        },
        legend: {
          show: false,
          orient: "vertical",
          right: 0,
          // right: 'center',
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 6,
          textStyle: {
            color: "#333",
            fontSize: 12
          }
        },
        series: [{
          // name: this.$t('Message.Andon_Andon'),
          type: 'pie',
          roseType: 'area',
          itemStyle: {
            borderRadius: 4
          },
          radius: ["20%", '80%'],
          center: ['50%', '50%'],
          data: [
            // { value: 1048, name: '设备呼叫' },
            // { value: 735, name: '物料呼叫' },
            // { value: 580, name: '工艺呼叫' },
            // { value: 484, name: '人员呼叫' },
            // { value: 300, name: '质量呼叫' },
          ],
          emphasis: {
            show: false
          },
          label: {
            show: true,
          },
          labelLine: {
            show: true,
            length: 5,
            length2: 8,
          },
        }]
      },
    }
  },
  props: ["StartDateTime", "EndDateTime", "cardName", "isCard"],
  watch: {
    StartDateTime() {
      this.getData()
    },
    EndDateTime() {
      this.getData()
    }
  },
  mounted() {
    if (this.isCard) { //首页卡片
      this.getAlarmDate(this.anDengBtn)
    } else {
      this.getData()
    }
  },
  methods: {
    refresh() {
      if (this.isCard) { //首页卡片
        this.getAlarmDate(this.anDengBtn)
      } else {
        this.getData()
      }
    },
    getAlarmDate(n) {
      this.anDengBtn = n
      let end = moment().add(1, "days").format('YYYY-MM-DD')
      let start = moment().subtract(this.anDengBtn - 1, "days").format('YYYY-MM-DD')
      this.getData(start, end)
    },
    getData(start, end) {

      this.$http.post("/api/AndonReport/GetTypeStatistics", '{}').then(res => {
        if (this.$isApiSuccess(res)) {
          let result = this.$getApiData(res)
          let list = result
          let arr = []
          // list = [{ ///假数据
          // 		RequestTypeName: "设备呼叫",
          // 		Count: 5
          // 	},
          // 	{
          // 		RequestTypeName: "人员呼叫",
          // 		Count: 10
          // 	},
          // 	{
          // 		RequestTypeName: "工艺呼叫",
          // 		Count: 5
          // 	},
          // 	{
          // 		RequestTypeName: "物料呼叫",
          // 		Count: 8
          // 	},
          // 	{
          // 		RequestTypeName: "质量呼叫",
          // 		Count: 10
          // 	}
          // ]
          list.forEach(item => {
            arr.push({
              name: item.RequestTypeName,
              value: item.Count
            })
          })
          this.dataList = arr
          this.shows = false
          this.$nextTick(function () {
            this.shows = true
            this.$nextTick(function () {
              let option = this.optionAndeng
              option.series[0].data = arr
              if (this.$refs.chart_andeng) {
                this.$refs.chart_andeng.init(echarts, chart => {
                  chart.setOption(option);
                });
              }

            })
          })
        } else {
          this.type = "error";
          var _selft = this;
          this.message = this.$errorMsg(this.$getApiBody(res))
          _selft.$refs.popup.open()
        }
      })

    },
    // 安灯柱状图
    setChartAnDeng() {
      let option = this.optionAndeng
      this.$refs.chart_andeng.init(echarts, chart => {
        chart.setOption(option);
      });
    },
  }
}
</script>

<style scoped>
.report-out {
  padding: 0 16px 0 16px;
  margin-top: 12px;
}

.report-title {
  padding: 15px 8px 0 8px;
  font-size: 14px;
  font-weight: bold;
}

.change-time-container {
  position: relative;
  /* display: flex; */
  width: 100%;
  /* justify-content: right; */
  clear: both;
  overflow: auto;
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.change-time-item {
  position: relative;
  width: 65px;
  height: 24px;
  line-height: 24px;
  font-size: 12px;
  border-radius: 16px;
  background-color: #fff;
  text-align: center;
  color: #333;
  border: 1px solid #e4e4e4;
  margin-right: 6px;
}

.change-time-item-current {
  background-color: #dc3040;
  border: 1px solid #dc3040;
  color: #fff;
}

.no-data1 {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}
</style>