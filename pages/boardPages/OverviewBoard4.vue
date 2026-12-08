<template>
	<view :class="'screen-wrapper screen-wrapper-' + currentSkin" :style="{ opacity: showPage ? 1 : 0 }">
		<view :class="showSubtitle ? 'dashboard-container-subtitle dashboard-container' : 'dashboard-container'"
			:style="scaleStyle">
			<image :src="backLine" class="ob4-backline ob4-backline-top"></image>
			<image :src="backLine" class="ob4-backline ob4-backline-bottom"></image>
			<header-board :boardName="boardName" :data-updated-at="dataUpdatedAt"></header-board>

			<view class="main-content ob4-main">
				<!-- 第1行：生产概况(5项一行) | 质量概况(三环+TOP5) -->
				<view class="ob4-row ob4-row-top">
					<view class="kpi-card ob4-card ob4-prod">
						<view class="kpi-title">生产概况</view>
						<view class="ob4-prod-row">
							<view class="ob4-kpi-item">
								<view class="ob4-metric-icon i-wo lg"><i class="scutumfont scutum-gongdan"></i></view>
								<view class="ob4-kpi-num">{{ summary.shiftWoCount }}</view>
								<text class="ob4-kpi-label">当班工单数</text>
							</view>
							<view class="ob4-kpi-item">
								<view class="ob4-metric-icon i-labor lg"><i class="scutumfont scutum-renyuan"></i></view>
								<view class="ob4-kpi-num">{{ summary.shiftLaborCount }}</view>
								<text class="ob4-kpi-label">当班人数</text>
							</view>
							<view class="ob4-kpi-item ob4-kpi-ring">
								<view class="ob4-open-ring">
									<view class="ob4-open-ring-bg" :style="openGaugeBg(summary.weekAchvRate, '#3b82f6')"></view>
									<view class="ob4-open-ring-center">
										<text class="ob4-ring-pct">{{ summary.weekAchvRate }}%</text>
										<text class="ob4-kpi-label">周达成率</text>
										<view class="ob4-stat-sub" :class="summary.weekAchvTrendClass">
											{{ summary.weekAchvTrendText }}
											<i class="scutumfont scutum-xiangshang4" v-if="summary.weekAchvTrendClass==='up'"></i>
											<i class="scutumfont scutum-xiangxia4" v-else-if="summary.weekAchvTrendClass==='down'"></i>
										</view>
									</view>
								</view>
							</view>
							<view class="ob4-kpi-item ob4-kpi-ring">
								<view class="ob4-open-ring">
									<view class="ob4-open-ring-bg" :style="openGaugeBg(summary.weekOnTimeRate, '#22c55e')"></view>
									<view class="ob4-open-ring-center">
										<text class="ob4-ring-pct">{{ summary.weekOnTimeRate }}%</text>
										<text class="ob4-kpi-label">周准时率</text>
										<view class="ob4-stat-sub" :class="summary.weekOnTimeTrendClass">
											{{ summary.weekOnTimeTrendText }}
											<i class="scutumfont scutum-xiangshang4" v-if="summary.weekOnTimeTrendClass==='up'"></i>
											<i class="scutumfont scutum-xiangxia4" v-else-if="summary.weekOnTimeTrendClass==='down'"></i>
										</view>
									</view>
								</view>
							</view>
							<view class="ob4-kpi-item">
								<view class="ob4-metric-icon i-report lg"><i class="scutumfont scutum-shengchantongji"></i></view>
								<view class="ob4-kpi-num">{{ summary.reportedWoCount }}<text class="ob4-kpi-unit">笔</text></view>
								<text class="ob4-kpi-label">已报工通知</text>
							</view>
						</view>
					</view>
					<view class="kpi-card ob4-card ob4-quality">
						<view class="kpi-title">质量概况</view>
						<view class="ob4-quality-body">
							<view class="ob4-ring-row">
								<view class="ob4-kpi-item">
									<view class="ob4-ring q" :style="gaugeStyle(quality.shiftFapr, '#7c6cff')">
										<view class="ob4-ring-inner">
											<text class="ob4-ring-pct">{{ quality.shiftFapr }}%</text>
										</view>
									</view>
									<view class="ob4-kpi-label ob4-kpi-label-wrap">
										<view>当班合格率</view>
										<view>(首件检)</view>
									</view>
								</view>
								<view class="ob4-kpi-item">
									<view class="ob4-ring q" :style="gaugeStyle(quality.shiftPatrol, '#38bdf8')">
										<view class="ob4-ring-inner">
											<text class="ob4-ring-pct">{{ quality.shiftPatrol }}%</text>
										</view>
									</view>
									<view class="ob4-kpi-label ob4-kpi-label-wrap">
										<view>当班合格率</view>
										<view>(巡检)</view>
									</view>
								</view>
								<view class="ob4-kpi-item">
									<view class="ob4-ring q" :style="gaugeStyle(quality.weekFinal, '#a78bfa')">
										<view class="ob4-ring-inner">
											<text class="ob4-ring-pct">{{ quality.weekFinal }}%</text>
										</view>
									</view>
									<view class="ob4-kpi-label ob4-kpi-label-wrap">
										<view>周合格率</view>
										<view>(终检)</view>
									</view>
								</view>
							</view>
							<view class="ob4-defect">
								<view class="ob4-defect-title">不良原因TOP5</view>
								<view v-for="(d, i) in quality.defectTop5" :key="i" class="ob4-defect-row">
									<view class="ob4-defect-rank" :class="'r' + (i + 1)">{{ i + 1 }}</view>
									<text class="ob4-defect-name">{{ d.name }}</text>
									<text class="ob4-defect-pct">{{ d.pct }}%</text>
								</view>
								<view v-if="!quality.defectTop5.length" class="ob4-empty">暂无数据</view>
							</view>
						</view>
					</view>
				</view>

				<!-- 第2行：生产趋势 | 质量趋势 | 设备状态 -->
				<view class="ob4-row ob4-row-mid">
					<view class="kpi-card ob4-card ob4-trend">
						<view class="kpi-title">生产趋势</view>
						<view class="ob4-chart"><l-echart ref="prodTrendChart"></l-echart></view>
					</view>
					<view class="kpi-card ob4-card ob4-trend">
						<view class="kpi-title">质量趋势</view>
						<view class="ob4-chart"><l-echart ref="qualityTrendChart"></l-echart></view>
					</view>
					<view class="kpi-card ob4-card ob4-eq">
						<view class="kpi-title">设备状态</view>
						<view class="ob4-eq-body">
							<view class="ob4-eq-donut">
								<l-echart ref="eqDonutChart"></l-echart>
								<view class="ob4-eq-donut-center">
									<view class="ob4-ring-pct">{{ equipment.oee }}%</view>
									<view class="ob4-kpi-label">设备综合<br>运行率</view>
								</view>
							</view>
							<view class="ob4-eq-counts">
								<view class="ob4-eq-count c-run">
									<view class="ob4-eq-count-name">运行中</view>
									<text class="ob4-eq-count-num">{{ equipment.running }}台</text>
								</view>
								<view class="ob4-eq-count c-pm">
									<view class="ob4-eq-count-name">待保养</view>
									<text class="ob4-eq-count-num">{{ equipment.pendingMaint }}台</text>
								</view>
								<view class="ob4-eq-count c-repair">
									<view class="ob4-eq-count-name">待维修</view>
									<text class="ob4-eq-count-num">{{ equipment.pendingRepair }}台</text>
								</view>
								<view class="ob4-eq-count c-stop">
									<view class="ob4-eq-count-name">停机</view>
									<text class="ob4-eq-count-num">{{ equipment.stopped }}台</text>
								</view>
							</view>
							<view class="ob4-eq-rates">
								<view class="ob4-mini mini-insp">
									<view class="ob4-metric-icon i-insp"><i class="scutumfont scutum-jianyanjihua"></i></view>
									<view class="ob4-mini-text">
										<text class="ob4-mini-name">点检达成率</text>
										<text class="ob4-mini-val">{{ equipment.inspRate }}%</text>
									</view>
								</view>
								<view class="ob4-mini mini-maint">
									<view class="ob4-metric-icon i-maint"><i class="scutumfont scutum-shebeibaoyang"></i></view>
									<view class="ob4-mini-text">
										<text class="ob4-mini-name">保养达成率</text>
										<text class="ob4-mini-val">{{ equipment.maintRate }}%</text>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>

				<!-- 第3行：首件检 | 巡检 | 终检 | 维保待办 -->
				<view class="ob4-row ob4-row-bottom">
					<view class="kpi-card ob4-card">
						<view class="kpi-title">首件检</view>
						<view class="ob4-chart"><l-echart ref="faprMonthChart"></l-echart></view>
					</view>
					<view class="kpi-card ob4-card">
						<view class="kpi-title">巡检</view>
						<view class="ob4-chart"><l-echart ref="patrolMonthChart"></l-echart></view>
					</view>
					<view class="kpi-card ob4-card">
						<view class="kpi-title">终检</view>
						<view class="ob4-chart"><l-echart ref="finalMonthChart"></l-echart></view>
					</view>
					<view class="kpi-card ob4-card ob4-todo-card">
						<view class="kpi-title">设备维保 · 待办</view>
						<view class="ob4-todo-row">
							<view class="ob4-todo-item">
								<view class="ob4-todo-ring" :style="gaugeStyle(todoRingPct(maintTodo.insp), '#F5A623')">
									<view class="ob4-todo-ring-inner">
										<text class="ob4-todo-val">{{ maintTodo.insp }}</text>
									</view>
								</view>
								<text class="ob4-todo-label">点检待完成</text>
							</view>
							<view class="ob4-todo-item">
								<view class="ob4-todo-ring" :style="gaugeStyle(todoRingPct(maintTodo.maint), '#4DA3FF')">
									<view class="ob4-todo-ring-inner">
										<text class="ob4-todo-val">{{ maintTodo.maint }}</text>
									</view>
								</view>
								<text class="ob4-todo-label">保养待完成</text>
							</view>
							<view class="ob4-todo-item">
								<view class="ob4-todo-ring" :style="gaugeStyle(todoRingPct(maintTodo.repair), '#FF5A5F')">
									<view class="ob4-todo-ring-inner">
										<text class="ob4-todo-val">{{ maintTodo.repair }}</text>
									</view>
								</view>
								<text class="ob4-todo-label">设备待维修</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import * as echarts from 'echarts'
import {
  createBoardPoll
} from '@/common/js/boardPoll.js'

const backLine = require('@/common/images/icon9.png')
const QUALITY_TARGET = 98

export default {
  name: 'OverviewBoard4',
  data() {
    return {
      backLine,
      showPage: false,
      showSubtitle: false,
      scaleStyle: 'transform: translate(-50%, -50%) scale(1, 1);',
      currentSkin: uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2,
      boardName: '',
      AreaCode: '',
      AreaList: [],
      AreaId: [],
      deptIdSet: [],
      dataUpdatedAt: '',
      charts: {},
      workShiftList: [],
      currentWorkShiftId: 0,
      todayStr: '',
      serverNow: '',
      summary: {
        shiftWoCount: 0,
        shiftLaborCount: 0,
        weekAchvRate: 0,
        weekOnTimeRate: 0,
        weekAchvTrendText: '',
        weekOnTimeTrendText: '',
        weekAchvTrendClass: '',
        weekOnTimeTrendClass: '',
        reportedWoCount: 0
      },
      quality: {
        shiftFapr: 0,
        shiftPatrol: 0,
        weekFinal: 0,
        defectTop5: []
      },
      equipment: {
        oee: 0,
        running: 0,
        pendingMaint: 0,
        pendingRepair: 0,
        stopped: 0,
        inspRate: 0,
        maintRate: 0
      },
      maintTodo: {
        insp: 0,
        maint: 0,
        repair: 0
      },
      // 勿用 _ 前缀：Vue2 不会把 _/$ 开头的 data 代理到 this 上
      trendCache: {
        prodX: [],
        prodActual: [],
        prodPlan: [],
        qualityX: [],
        qualityRate: [],
        faprMonthX: [],
        faprMonthY: [],
        patrolMonthY: [],
        finalMonthY: []
      }
    }
  },
  onLoad(option) {
    this.boardName = option.name || ''
    this.AreaCode = option.AreaCode || ''
    this._poll = createBoardPoll(() => this.$store.state.PeriodTime, {
      onSuccess: () => {
        this.dataUpdatedAt = Date.now()
      }
    })
  },
  mounted() {
    uni.showLoading({})
    this.currentSkin = uni.getStorageSync('currentSkin') ? uni.getStorageSync('currentSkin') : 2
    // 防止接口慢/样式未就绪时一直 opacity:0 白屏
    this.$nextTick(() => {
      this.reRenderScaleAndCharts()
      setTimeout(() => {
        if (!this.showPage) {
          this.handleScale()
          this.showPage = true
          uni.hideLoading()
        }
      }, 1500)
    })
    uni.onWindowResize(this.reRenderScaleAndCharts)
    uni.$on('changeSkin', e => {
      this.currentSkin = e
      this.$nextTick(() => this.redrawAllCharts())
    })
  },
  beforeDestroy() {
    uni.$off('changeSkin')
    uni.offWindowResize(this.reRenderScaleAndCharts)
    if (this._poll) this._poll.stop()
    Object.keys(this.charts || {}).forEach(k => {
      const c = this.charts[k]
      if (c && c.dispose) c.dispose()
    })
  },
  methods: {
    getChartRef(name) {
      const r = this.$refs[name]
      return Array.isArray(r) ? r[0] : r
    },
    getTextColor() {
      return this.$store.state.getTextColor
    },
    getSplitLine() {
      return {
        show: true,
        lineStyle: {
          color: this.$store.state.getLineColor,
          type: 'solid'
        }
      }
    },
    reRenderScaleAndCharts() {
      // 与 OverviewBoard3 一致：先还原 1:1，再初始化/resize，最后 scale 并显示
      this.scaleStyle = 'transform: translate(-50%, -50%) scale(1, 1);'
      setTimeout(() => {
        if (!Object.keys(this.charts).length) {
          this.bootstrap()
        } else {
          Object.keys(this.charts).forEach(k => {
            const c = this.charts[k]
            if (c && c.resize) c.resize()
          })
        }
        setTimeout(() => {
          this.handleScale()
          this.showPage = true
          uni.hideLoading()
        }, 100)
      }, 100)
    },
    handleScale() {
      try {
        const info = uni.getSystemInfoSync()
        const sx = (info.windowWidth || 1920) / 1920
        const sy = (info.windowHeight || 1080) / 1080
        this.scaleStyle = `transform: translate(-50%, -50%) scale(${sx}, ${sy});`
      } catch (e) {
        this.scaleStyle = 'transform: translate(-50%, -50%) scale(1, 1);'
      }
    },
    bootstrap() {
      try {
        this.initEmptyCharts()
      } catch (e) {
        console.error('OverviewBoard4 init charts', e)
      }
      this.loadContext()
        .then(() => this.refreshAll())
        .catch(e => {
          console.error('OverviewBoard4 refresh', e)
        })
        .finally(() => {
          uni.hideLoading()
          this.handleScale()
          this.showPage = true
          this.scheduleNextPoll()
        })
    },
    scheduleNextPoll() {
      const run = () => {
        if (!this._poll || !this._poll.begin()) {
          return
        }
        this.refreshAll()
          .then(() => this._poll.finish(true, run))
          .catch(() => this._poll.finish(false, run))
      }
      setTimeout(run, this.$store.state.PeriodTime || 60000)
    },
    ensureServerToday() {
      return this.$fetchServerNow().then(serverNow => {
        this.serverNow = serverNow
        this.todayStr = this.$moment(serverNow).format('YYYY-MM-DD')
        return this.todayStr
      })
    },
    loadContext() {
      return Promise.all([
        this.ensureServerToday(),
        this.$http.post('/api/MasterData/GetWorkShiftList', JSON.stringify({
          FilterConditions: [],
          SortConditions: []
        })).then(res => {
          if (this.$isApiSuccess(res)) {
            const data = this.$getApiData(res)
            this.workShiftList = data.Collection || data || []
          }
        }).catch(() => { }),
        this.$http.post('/api/FactoryModel/GetAreaList', '{}').then(res => {
          if (this.$isApiSuccess(res)) {
            this.AreaList = this.$getApiData(res).Collection || []
            const codes = (this.AreaCode || '').split(',').filter(Boolean)
            const list = this.AreaList.filter(a => codes.indexOf(a.AreaCode) > -1)
            this.AreaId = list.map(a => a.AreaId)
          }
        }).catch(() => { })
      ]).then(() => {
        this.resolveCurrentShift()
        return this.loadDeptIds()
      })
    },
    toMinutes(timeStr) {
      const m = String(timeStr || '').match(/(\d{1,2}):(\d{2})/)
      if (!m) return 0
      return Number(m[1]) * 60 + Number(m[2])
    },
    resolveCurrentShift() {
      const nowMin = this.toMinutes(this.$moment(this.serverNow).format('HH:mm:ss'))
      const hit = (this.workShiftList || []).find(item => {
        const start = this.toMinutes(item.StartTime)
        const end = this.toMinutes(item.EndTime)
        const cross = item.IsCrossDay == 1 || start > end
        if (cross) return nowMin >= start || nowMin < end
        return nowMin >= start && nowMin < end
      })
      this.currentWorkShiftId = hit ? hit.WorkShiftId || hit.Id || 0 : 0
    },
    // AreaCode 与部门 DeptCode 一致（产品课/手工=35110000 等），按部门对齐 Web 维保口径
    loadDeptIds() {
      const codes = (this.AreaCode || '').split(',').filter(Boolean)
      if (!codes.length) {
        this.deptIdSet = []
        return Promise.resolve()
      }
      return this.$http.post('/api/MasterData/GetDepartmentList', JSON.stringify({
        FilterConditions: [],
        SortConditions: []
      })).then(res => {
        if (!this.$isApiSuccess(res)) {
          this.deptIdSet = []
          return
        }
        const col = this.$getApiData(res).Collection || []
        this.deptIdSet = col
          .filter(d => codes.indexOf(String(d.DeptCode)) > -1)
          .map(d => d.DeptId)
          .filter(id => id != null)
      }).catch(() => {
        this.deptIdSet = []
      })
    },
    refreshAll() {
      if (!this.AreaId.length) return Promise.resolve()
      return this.ensureServerToday().then(() => Promise.all([
        this.loadProdSummary(),
        this.loadLaborCount(),
        this.loadWeekKpi(),
        this.loadQualitySummary(),
        this.loadEquipment(),
        this.loadMaint(),
        this.loadTrends()
      ])).then(() => {
        this.dataUpdatedAt = Date.now()
        this.redrawAllCharts()
      })
    },
    queryList(url, filter) {
      return this.$http.post(url, JSON.stringify(filter || {
        FilterConditions: [],
        SortConditions: []
      })).then(res => {
        if (!this.$isApiSuccess(res)) return []
        const data = this.$getApiData(res)
        return data.Collection || (Array.isArray(data) ? data : []) || []
      }).catch(() => [])
    },
    queryCube(code, gran, areaId, begin, end) {
      return this.$http.post('/api/PerfAnalysis/QueryIndicatorCube', JSON.stringify({
        IndicatorCode: code,
        TimeGranularity: gran,
        SpaceGranularity: 20,
        DimArea: areaId,
        BeginDate: begin + ' 00:00:00',
        EndDate: end + ' 23:59:59'
      })).then(res => {
        if (!this.$isApiSuccess(res)) return []
        return this.$getApiData(res) || []
      }).catch(() => [])
    },
    pickPct(list) {
      const vals = (list || []).map(a => {
        const n = Number(a.IndicatorValue)
        return isNaN(n) ? null : parseFloat(n.toFixed(2))
      }).filter(v => v !== null)
      if (!vals.length) return null
      return parseFloat((vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(2))
    },
    avg(arr) {
      const vals = (arr || []).filter(v => v !== null && v !== undefined)
      if (!vals.length) return 0
      return parseFloat((vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(2))
    },
    loadProdSummary() {
      const areaIdsParam = this.AreaId.join(',')
      const sortFilter = {
        FilterConditions: [{
          FieldName: 'WorkOrderStatus',
          FieldValues: [200, 210, 220],
          Operator: 'Or'
        }]
      }
      return this.$http.post('/api/DataViz/GetAreaWorkOrderOverview?areaIds=' + areaIdsParam, JSON.stringify(
        sortFilter)).then(res => {
          if (!this.$isApiSuccess(res)) return
          const list = this.$getApiData(res).Collection || []
          this.summary.shiftWoCount = list.length
          this.summary.reportedWoCount = list.filter(a => Number(a.CpltQty || a.OutputQty || 0) > 0)
            .length
          // 生产趋势用近 7 日：按 Est/Plan 日期粗聚合
          const days = this.$getDaysBetween(this.$moment(this.todayStr).add(-6, 'days').format(
            'YYYY-MM-DD'), this.todayStr)
          const actual = []
          const plan = []
          const xs = []
          days.forEach(d => {
            xs.push(this.$moment(d).format('MM/DD'))
            let a = 0
            let p = 0
            list.forEach(wo => {
              const day = this.$moment(wo.PlanStartAt || wo.EstCompleteAt || wo
                .CreatedAt).format('YYYY-MM-DD')
              if (day === d) {
                a += Number(wo.CpltQty || wo.OutputQty || 0)
                p += Number(wo.Qty || 0)
              }
            })
            actual.push(a)
            plan.push(p)
          })
          this.trendCache.prodX = xs
          this.trendCache.prodActual = actual
          this.trendCache.prodPlan = plan
        }).catch(() => { })
    },
    loadLaborCount() {
      if (!this.currentWorkShiftId || !this.AreaId.length) {
        this.summary.shiftLaborCount = 0
        return Promise.resolve()
      }
      const filter = {
        FilterConditions: [{
          FieldName: 'AreaId',
          FieldValues: this.AreaId,
          Operator: 'Or'
        },
        {
          FieldName: 'WorkShiftId',
          FieldValues: [this.currentWorkShiftId],
          Operator: 'Equals'
        },
        {
          FieldName: 'ScheduleDate',
          FieldValues: [this.todayStr],
          Operator: 'Equals'
        }
        ],
        SortConditions: []
      }
      return this.queryList('/api/LaborMgmt/GetLineShiftScheduleList', filter).then(list => {
        this.summary.shiftLaborCount = (list || []).reduce((s, r) => s + Number(r.LaborCount || 0), 0)
      })
    },
    loadWeekKpi() {
      const start = this.$moment(this.todayStr).add(-6, 'days').format('YYYY-MM-DD')
      const end = this.todayStr
      const monthStart = this.$moment(this.todayStr).startOf('month').format('YYYY-MM-DD')
      const prevStart = this.$moment(start).add(-7, 'days').format('YYYY-MM-DD')
      const prevEnd = this.$moment(start).add(-1, 'days').format('YYYY-MM-DD')
      const loadRange = (code, s, e, gran = 40) => Promise.all(this.AreaId.map(id => this.queryCube(code, gran, id, s, e)
        .then(rows => this.pickPct(rows)))).then(vals => this.avg(vals))
      return Promise.all([
        loadRange('ProdAchvRate', start, end),
        loadRange('ProdOnTimeRate', start, end),
        loadRange('ProdAchvRate', prevStart, prevEnd),
        loadRange('ProdOnTimeRate', prevStart, prevEnd),
        // 设备综合运行率：本月（月粒度）
        loadRange('Oee', monthStart, end, 20)
      ]).then(([achv, ontime, achvPrev, ontimePrev, oee]) => {
        this.summary.weekAchvRate = achv
        this.summary.weekOnTimeRate = ontime
        this.equipment.oee = oee
        const fmt = (cur, prev) => {
          const d = parseFloat((cur - prev).toFixed(2))
          if (d >= 0) return {
            text: '+' + d + '%',
            cls: 'up'
          }
          return {
            text: d + '%',
            cls: 'down'
          }
        }
        const a = fmt(achv, achvPrev)
        const o = fmt(ontime, ontimePrev)
        this.summary.weekAchvTrendText = a.text
        this.summary.weekAchvTrendClass = a.cls
        this.summary.weekOnTimeTrendText = o.text
        this.summary.weekOnTimeTrendClass = o.cls
      })
    },
    inspPassRate(list) {
      const arr = list || []
      if (!arr.length) return 0
      const pass = arr.filter(a => Number(a.InspResult) === 1).length
      return parseFloat(((pass / arr.length) * 100).toFixed(2))
    },
    // 闭合环：用 SVG data-URI，避免电视 WebView 不支持 conic-gradient
    gaugeStyle(pct, color) {
      const p = Math.max(0, Math.min(100, Number(pct) || 0))
      const track = this.currentSkin == 2 ? 'rgba(66,86,126,0.22)' : 'rgba(148,163,184,0.35)'
      const size = 120
      const mid = size / 2
      const sw = 14
      const r = (size - sw) / 2
      const c = 2 * Math.PI * r
      const prog = (p / 100) * c
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '">' +
        '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="' + track +
        '" stroke-width="' + sw + '"/>' +
        '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="' + color +
        '" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' +
        prog.toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(-90 ' + mid + ' ' + mid + ')"/>' +
        '</svg>'
      return {
        backgroundImage: 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")',
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        backgroundColor: 'transparent'
      }
    },
    // 待办环进度：相对三个待办最大值，体现进度条比例
    todoRingPct(n) {
      const v = Number(n) || 0
      const max = Math.max(this.maintTodo.insp, this.maintTodo.maint, this.maintTodo.repair, 1)
      if (v <= 0) return 0
      return Math.max(18, Math.min(100, Math.round((v / max) * 100)))
    },
    // 生产概况 / 维保待办：底部开口不闭合环（缺口居中朝下，两端水平）
    openGaugeBg(pct, color) {
      const p = Math.max(0, Math.min(100, Number(pct) || 0))
      const track = this.currentSkin == 2 ? 'rgba(66,86,126,0.22)' : 'rgba(148,163,184,0.35)'
      const r = 60
      const sw = 14
      const arcRatio = 0.6
      // viewBox 需容纳 r + sw/2
      const size = Math.ceil((r + sw / 2) * 2) + 4
      const mid = size / 2
      const c = 2 * Math.PI * r
      const arc = c * arcRatio
      const prog = (p / 100) * arc
      // SVG 0°在3点顺时针；缺口中心朝6点，两端才能水平
      const rot = 90 + ((1 - arcRatio) * 360) / 2
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '">' +
        '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="' + track +
        '" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' +
        arc.toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(' + rot + ' ' + mid + ' ' + mid + ')"/>' +
        '<circle cx="' + mid + '" cy="' + mid + '" r="' + r + '" fill="none" stroke="' + color +
        '" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' +
        prog.toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(' + rot + ' ' + mid + ' ' + mid + ')"/>' +
        '</svg>'
      return {
        backgroundImage: 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")',
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat'
      }
    },
    // InspType: 1000首件 / 1100巡检 / 1300FQC；OrderStatus 可逗号分隔
    fetchInspOrderPage(inspType, areaId, start, end, orderStatus) {
      const query = {
        InspType: inspType,
        StartDate: start,
        EndDate: end,
        PageIndex: 1,
        PageSize: 9999
      }
      if (areaId != null && areaId !== '') {
        query.AreaId = Number(areaId)
      }
      if (orderStatus != null && orderStatus !== '') {
        query.OrderStatus = String(orderStatus)
      }
      return this.$http.post('/api/QualityMgmt/GetInspOrderPage', JSON.stringify(query)).then(res => {
        if (!this.$isApiSuccess(res)) return []
        const raw = this.$getApiData(res)
        if (Array.isArray(raw)) return raw
        return (raw && (raw.Collection || raw.Items || raw.List)) || []
      }).catch(() => [])
    },
    mergeInspLists(lists) {
      const merged = []
      const seen = {}
        ; (lists || []).forEach(arr => {
          ; (arr || []).forEach(row => {
            const id = row && row.InspOrderId
            if (id != null) {
              if (seen[id]) return
              seen[id] = true
            }
            merged.push(row)
          })
        })
      return merged
    },
    loadQualitySummary() {
      const start7 = this.$moment(this.todayStr).add(-6, 'days').format('YYYY-MM-DD')
      const faprTasks = this.AreaId.map(id => this.fetchInspOrderPage(1000, id, this.todayStr, this
        .todayStr, '110,200'))
      const patrolTasks = this.AreaId.map(id => this.fetchInspOrderPage(1100, id, this.todayStr, this
        .todayStr, '110,200'))
      const finalTasks = this.AreaId.map(id => this.fetchInspOrderPage(1300, id, start7, this.todayStr,
        '110,200'))
      return Promise.all([
        Promise.all(faprTasks),
        Promise.all(patrolTasks),
        Promise.all(finalTasks),
        this.loadDefectTop3()
      ]).then(([faprGroups, patrolGroups, finalGroups]) => {
        const fapr = this.mergeInspLists(faprGroups)
        const patrol = this.mergeInspLists(patrolGroups)
        const finals = this.mergeInspLists(finalGroups)
        this.quality.shiftFapr = this.inspPassRate(fapr)
        this.quality.shiftPatrol = this.inspPassRate(patrol)
        let qty = 0
        let good = 0
        finals.forEach(a => {
          qty += Number(a.Qty || 0)
          good += Number(a.QualifiedQty || 0)
        })
        this.quality.weekFinal = qty > 0 ? parseFloat(((good / qty) * 100).toFixed(2)) : 0
        const days = this.$getDaysBetween(start7, this.todayStr)
        const qx = []
        const qy = []
        days.forEach(d => {
          qx.push(this.$moment(d).format('MM/DD'))
          let t = 0
          let g = 0
          finals.forEach(a => {
            const day = this.$moment(a.InspOrderDate).format('YYYY-MM-DD')
            if (day === d) {
              t += Number(a.Qty || 0)
              g += Number(a.QualifiedQty || 0)
            }
          })
          qy.push(t > 0 ? parseFloat(((g / t) * 100).toFixed(2)) : null)
        })
        this.trendCache.qualityX = qx
        this.trendCache.qualityRate = qy
        return this.loadMonthInspCharts()
      })
    },
    loadDefectTop3() {
      // 与 qualityBoard2 / productBoard2 一致：后端 QueryFilterOperator 无 Between
      const start = this.$moment(this.todayStr).add(-1, 'months').format('YYYY-MM-DD')
      const endExclusive = this.$moment(this.todayStr).add(1, 'day').format('YYYY-MM-DD')
      const filterConditions = [{
        FieldName: 'InspOrderDate',
        FieldValues: [start],
        Operator: 'IsGreaterThanOrEqaulTo'
      }, {
        FieldName: 'InspOrderDate',
        FieldValues: [endExclusive],
        Operator: 'IsLessThan'
      }, {
        FieldName: 'InspType',
        FieldValues: [1300],
        Operator: 'Equals'
      }]
      if (this.AreaId && this.AreaId.length) {
        filterConditions.push({
          FieldName: 'AreaId',
          FieldValues: this.AreaId,
          Operator: 'Or'
        })
      }
      const sortFilter = {
        SortConditions: [{
          FieldName: 'InspOrderDate',
          Operator: 'DESC'
        }],
        PageCondition: {
          PageIndex: 1,
          PageSize: 9999
        },
        FilterConditions: filterConditions
      }
      return this.$http.post('/api/QualityMgmt/GetInspOrderDefectDetails', JSON.stringify(sortFilter))
        .then(res => {
          if (!this.$isApiSuccess(res)) {
            this.quality.defectTop5 = []
            return
          }
          const raw = this.$getApiData(res)
          let list = []
          if (Array.isArray(raw)) {
            list = raw
          } else if (raw) {
            list = raw.Collection || raw.Items || raw.List || []
          }
          const map = {}
          let total = 0
            ; (list || []).forEach(r => {
              const name = r.DefectName || r.DefectCode || '-'
              const q = Number(r.Quantity != null ? r.Quantity : r.Qty) || 0
              map[name] = (map[name] || 0) + q
              total += q
            })
          this.quality.defectTop5 = Object.keys(map).map(k => ({
            name: k,
            num: map[k],
            pct: total ? parseFloat(((map[k] / total) * 100).toFixed(1)) : 0
          })).sort((a, b) => b.num - a.num).slice(0, 5)
        }).catch(() => {
          this.quality.defectTop5 = []
        })
    },
    loadMonthInspCharts() {
      // 近5个月：左旧右新（时间正序）
      const months = []
      for (let i = 4; i >= 0; i--) {
        months.push(this.$moment(this.todayStr).clone().add(-i, 'months').format('YYYY-MM'))
      }
      const start = months[0] + '-01'
      const end = this.todayStr
      const faprTasks = []
      const patrolTasks = []
      const finalTasks = []
      this.AreaId.forEach(id => {
        faprTasks.push(this.fetchInspOrderPage(1000, id, start, end, '110,200'))
        patrolTasks.push(this.fetchInspOrderPage(1100, id, start, end, '110,200'))
        finalTasks.push(this.fetchInspOrderPage(1300, id, start, end, '110,200'))
      })
      return Promise.all([
        Promise.all(faprTasks),
        Promise.all(patrolTasks),
        Promise.all(finalTasks)
      ]).then(([faprGroups, patrolGroups, finalGroups]) => {
        const faprAll = this.mergeInspLists(faprGroups)
        const patrolAll = this.mergeInspLists(patrolGroups)
        const finals = this.mergeInspLists(finalGroups)
        const rateByMonth = (list, isFinal) => months.map(m => {
          const rows = (list || []).filter(a => this.$moment(a.InspOrderDate).format(
            'YYYY-MM') === m)
          if (isFinal) {
            let t = 0
            let g = 0
            rows.forEach(a => {
              t += Number(a.Qty || 0)
              g += Number(a.QualifiedQty || 0)
            })
            return t > 0 ? parseFloat(((g / t) * 100).toFixed(2)) : 0
          }
          return this.inspPassRate(rows)
        })
        this.trendCache.faprMonthX = months.map(m => m.slice(5) + '月')
        this.trendCache.faprMonthY = rateByMonth(faprAll, false)
        this.trendCache.patrolMonthY = rateByMonth(patrolAll, false)
        this.trendCache.finalMonthY = rateByMonth(finals, true)
      })
    },
    loadEquipment() {
      const areaIdsParam = this.AreaId.join(',')
      return this.$http.post('/api/DataViz/GetAreaWorkCenterOverview?areaIds=' + areaIdsParam, '{}').then(
        res => {
          if (!this.$isApiSuccess(res)) return
          const list = this.$getApiData(res).Collection || this.$getApiData(res) || []
          const arr = Array.isArray(list) ? list : []
          let running = 0
          let pendingMaint = 0
          let pendingRepair = 0
          let stopped = 0
          arr.forEach(d => {
            const s = Number(d.EqStatus)
            if (s === 3020) running++
            else if (s === 3060) pendingMaint++
            else if (s === 3030) pendingRepair++
            else if (s === 3040 || s === 3010 || s === 3050) stopped++
          })
          this.equipment.running = running
          this.equipment.pendingMaint = pendingMaint
          this.equipment.pendingRepair = pendingRepair
          this.equipment.stopped = stopped
        }).catch(() => { })
    },
    buildDeptScopeFilter() {
      if (!this.deptIdSet || !this.deptIdSet.length) return []
      // 与 Web 维保列表一致：单据按 EqDeptId 过滤
      return [{
        FieldName: 'EqDeptId',
        FieldValues: this.deptIdSet.map(id => Number(id)),
        Operator: this.deptIdSet.length > 1 ? 'Or' : 'Equals'
      }]
    },
    loadMaint() {
      const monthStart = this.$moment(this.todayStr).startOf('month').format('YYYY-MM-DD')
      const endExclusive = this.$moment(this.todayStr).add(1, 'day').format('YYYY-MM-DD')
      const deptScope = this.buildDeptScopeFilter()
      if (!deptScope.length) {
        this.maintTodo.insp = 0
        this.maintTodo.maint = 0
        this.maintTodo.repair = 0
        this.equipment.inspRate = 0
        this.equipment.maintRate = 0
        return Promise.resolve()
      }
      // 与 Web 一致：按设备所属部门 EqDeptId 过滤（AreaCode = DeptCode）
      const openFilter = {
        FilterConditions: deptScope.slice(),
        SortConditions: []
      }
      const monthFilter = (dateField) => ({
        FilterConditions: deptScope.concat([{
          FieldName: dateField,
          FieldValues: [monthStart],
          Operator: 'IsGreaterThanOrEqaulTo'
        }, {
          FieldName: dateField,
          FieldValues: [endExclusive],
          Operator: 'IsLessThan'
        }]),
        SortConditions: []
      })
      return Promise.all([
        this.queryList('/api/MaintMgmt/GetEqInspOrderList', openFilter),
        this.queryList('/api/MaintMgmt/GetEqInspOrderList', monthFilter('PlanDate')),
        this.queryList('/api/MaintMgmt/GetEqMaintOrderList', openFilter),
        this.queryList('/api/MaintMgmt/GetEqMaintOrderList', monthFilter('PlanDate')),
        this.queryList('/api/MaintMgmt/GetEqRepairOrderList', openFilter)
      ]).then(([inspOpen, inspMonthRaw, maintOpen, maintMonthRaw, repairOpen]) => {
        this.maintTodo.insp = (inspOpen || []).filter(r => [100, 200].indexOf(Number(r.EqInspOrderStatus)) > -1)
          .length
        this.maintTodo.maint = (maintOpen || []).filter(r => [100, 200].indexOf(Number(r.EqMaintOrderStatus)) > -1)
          .length
        this.maintTodo.repair = (repairOpen || []).filter(r => [100, 200].indexOf(Number(r.EqRepairOrderStatus)) > -1)
          .length
        const inspMonth = inspMonthRaw || []
        const maintMonth = maintMonthRaw || []
        const inspDone = inspMonth.filter(r => Number(r.EqInspOrderStatus) === 400).length
        const maintDone = maintMonth.filter(r => Number(r.EqMaintOrderStatus) === 400).length
        this.equipment.inspRate = inspMonth.length ? parseFloat(((inspDone / inspMonth.length) * 100)
          .toFixed(1)) : 0
        this.equipment.maintRate = maintMonth.length ? parseFloat(((maintDone / maintMonth.length) *
          100).toFixed(1)) : 0
      }).catch(() => {
        this.maintTodo.insp = 0
        this.maintTodo.maint = 0
        this.maintTodo.repair = 0
        this.equipment.inspRate = 0
        this.equipment.maintRate = 0
      })
    },
    loadTrends() {
      return Promise.resolve()
    },
    initEmptyCharts() {
      this.bindChart('prodTrendChart', 'prodTrend', this.buildProdTrendOption())
      this.bindChart('qualityTrendChart', 'qualityTrend', this.buildQualityTrendOption())
      this.bindChart('eqDonutChart', 'eqDonut', this.buildEqDonutOption())
      this.bindChart('faprMonthChart', 'faprMonth', this.buildMonthBarOption([], [], ['#60a5fa', '#2563eb']))
      this.bindChart('patrolMonthChart', 'patrolMonth', this.buildMonthBarOption([], [], ['#16a34a', '#166534']))
      this.bindChart('finalMonthChart', 'finalMonth', this.buildMonthBarOption([], [], ['#a78bfa', '#8B5CF6']))
    },
    bindChart(refName, key, option) {
      const node = this.getChartRef(refName)
      if (!node || !node.init) return
      node.init(echarts, chart => {
        chart.setOption(option)
        this.charts[key] = chart
      })
    },
    redrawAllCharts() {
      const c = this.trendCache
      if (this.charts.prodTrend) this.charts.prodTrend.setOption(this.buildProdTrendOption(c.prodX, c
        .prodActual, c.prodPlan), true)
      if (this.charts.qualityTrend) this.charts.qualityTrend.setOption(this.buildQualityTrendOption(c
        .qualityX, c.qualityRate), true)
      if (this.charts.eqDonut) this.charts.eqDonut.setOption(this.buildEqDonutOption(), true)
      if (this.charts.faprMonth) this.charts.faprMonth.setOption(this.buildMonthBarOption(c.faprMonthX, c
        .faprMonthY, ['#60a5fa', '#2563eb']), true)
      if (this.charts.patrolMonth) this.charts.patrolMonth.setOption(this.buildMonthBarOption(c.faprMonthX, c
        .patrolMonthY, ['#16a34a', '#166534']), true)
      if (this.charts.finalMonth) this.charts.finalMonth.setOption(this.buildMonthBarOption(c.faprMonthX, c
        .finalMonthY, ['#a78bfa', '#8B5CF6']), true)
      Object.keys(this.charts).forEach(k => {
        const ch = this.charts[k]
        if (ch && ch.resize) ch.resize()
      })
    },
    buildProdTrendOption(x, actual, plan) {
      const textColor = this.getTextColor()
      const areaTop = this.currentSkin == 2 ? 'rgba(59,130,246,0.28)' : 'rgba(59,130,246,0.45)'
      return {
        animation: false,
        color: ['#3b82f6', '#93c5fd'],
        grid: {
          top: 38,
          left: 84,
          right: 26,
          bottom: 28
        },
        legend: {
          // 虚线 [18,12] 一周期 30，加长到约 3 个周期；无圆点
          data: [{
            name: '当班产量',
            icon: 'roundRect'
          }, {
            name: '计划产量'
          }],
          itemWidth: 60,
          itemHeight: 3,
          itemGap: 18,
          textStyle: {
            color: textColor,
            fontSize: 16
          },
          top: 0,
          right: 8
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: x || [],
          axisLabel: {
            color: textColor,
            fontSize: 16
          },
          axisLine: {
            lineStyle: {
              color: this.$store.state.getLineColor
            }
          }
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: textColor,
            fontSize: 16
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          name: '当班产量',
          type: 'line',
          data: actual || [],
          smooth: true,
          symbol: 'circle',
          symbolSize: 12,
          itemStyle: {
            color: '#3b82f6'
          },
          lineStyle: {
            width: 4
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0.6,
              color: areaTop
            }, {
              offset: 1,
              color: 'rgba(59,130,246,0.02)'
            }])
          }
        }, {
          name: '计划产量',
          type: 'line',
          data: plan || [],
          smooth: true,
          symbol: 'none',
          lineStyle: {
            type: [18, 12],
            color: '#93c5fd',
            width: 2
          }
        }]
      }
    },
    buildQualityTrendOption(x, rate) {
      const textColor = this.getTextColor()
      const target = (x || []).map(() => QUALITY_TARGET)
      const areaTop = this.currentSkin == 2 ? 'rgba(167,139,250,0.25)' : 'rgba(167,139,250,0.4)'
      return {
        animation: false,
        grid: {
          top: 58,
          left: 64,
          right: 26,
          bottom: 28
        },
        legend: {
          data: [{
            name: '合格率',
            icon: 'roundRect'
          }, {
            name: '目标值'
          }],
          itemWidth: 60,
          itemHeight: 3,
          itemGap: 18,
          textStyle: {
            color: textColor,
            fontSize: 16
          },
          top: 0,
          right: 8
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: x || [],
          axisLabel: {
            color: textColor,
            fontSize: 16
          }
        },
        yAxis: {
          type: 'value',
          min: 80,
          max: 100,
          axisLabel: {
            color: textColor,
            formatter: '{value}%',
            fontSize: 16
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          name: '合格率',
          type: 'line',
          data: rate || [],
          connectNulls: false,
          smooth: true,
          symbol: 'circle',
          symbolSize: 12,
          itemStyle: {
            color: '#a78bfa'
          },
          lineStyle: {
            width: 4
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0.6,
              color: areaTop
            }, {
              offset: 1,
              color: 'rgba(167,139,250,0.02)'
            }])
          },
          label: {
            show: true,
            formatter: p => (p.value == null ? '' : p.value + '%'),
            color: textColor,
            fontSize: 16
          }
        }, {
          name: '目标值',
          type: 'line',
          data: target,
          symbol: 'none',
          lineStyle: {
            type: [18, 12],
            color: '#c4b5fd',
            width: 1.5
          }
        }]
      }
    },
    buildEqDonutOption() {
      const run = Number(this.equipment.running) || 0
      const pm = Number(this.equipment.pendingMaint) || 0
      const repair = Number(this.equipment.pendingRepair) || 0
      const stop = Number(this.equipment.stopped) || 0
      const total = run + pm + repair + stop
      const data = total ? [{
        name: '运行中',
        value: run,
        itemStyle: {
          color: '#22d3ee'
        }
      }, {
        name: '待保养',
        value: pm,
        itemStyle: {
          color: '#eab308'
        }
      }, {
        name: '待维修',
        value: repair,
        itemStyle: {
          color: '#ef4444'
        }
      }, {
        name: '停机',
        value: stop,
        itemStyle: {
          color: '#64748b'
        }
      }] : [{
        name: '暂无',
        value: 1,
        itemStyle: {
          color: 'rgba(148,163,184,0.25)'
        }
      }]
      return {
        animation: false,
        series: [{
          type: 'pie',
          radius: ['72%', '88%'],
          center: ['50%', '50%'],
          silent: true,
          label: {
            show: false
          },
          labelLine: {
            show: false
          },
          data
        }]
      }
    },
    buildMonthBarOption(x, y, colors) {
      const textColor = this.getTextColor()
      const pair = Array.isArray(colors) ? colors : [colors || '#2563eb', colors || '#2563eb']
      return {
        animation: false,
        grid: {
          top: 28,
          left: 48,
          right: 10,
          bottom: 24
        },
        xAxis: {
          type: 'category',
          boundaryGap: true,
          data: x || [],
          axisLabel: {
            color: textColor,
            fontSize: 16,
            // 部分电视 WebView 上 auto 会只剩 1 个刻度；5 个月强制全显示
            interval: 0,
            hideOverlap: false,
            showMinLabel: true,
            showMaxLabel: true
          }
        },
        yAxis: {
          type: 'value',
          show: true,
          min: 80,
          max: 100,
          axisLabel: {
            color: textColor,
            formatter: '{value}%',
            fontSize: 16
          },
          splitLine: this.getSplitLine()
        },
        series: [{
          type: 'bar',
          data: y || [],
          barWidth: '46%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
              offset: 0,
              color: pair[0]
            }, {
              offset: 1,
              color: pair[1]
            }]),
            borderRadius: [8, 8, 0, 0]
          },
          label: {
            show: true,
            position: 'top',
            formatter: p => (p.value != null && p.value !== '' ? p.value + '%' : ''),
            color: textColor,
            fontSize: 16
          }
        }]
      }
    }
  }
}
</script>

<style lang="less">
	/* 与 productBoard2 / deviceBoard3 一致：必须引入 skin，否则无 1920×1080 画板会像白屏 */
	@import '@/common/css/skin.less';

	.ob4-backline {
		width: 1920px;
		height: 207px;
		display: block;
		position: absolute;
		left: 0;
	}

	.ob4-backline-top {
		top: 0;
		/* 电视 WebView 对 rotateX 支持差，用 2D 翻转 */
		transform: scaleY(-1);
	}

	.ob4-backline-bottom {
		bottom: 0;
	}

	/* 左右边距对称，保留可见留白（与顶上内容区大致对齐） */
	.dashboard-container {
		padding-left: 8px !important;
		padding-right: 8px !important;
	}

	.ob4-main.main-content {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		padding: 16px 12px 16px !important;
		box-sizing: border-box;
		/* gap 电视 WebView 不支持，改用兄弟 margin */
	}

	.ob4-main.main-content > .ob4-row + .ob4-row {
		margin-top: 16px;
	}

	.ob4-row {
		display: flex;
		min-height: 0;
	}

	/* 同行卡片间距：覆盖 .ob4-card.kpi-card { margin:0 !important } */
	.ob4-row > .ob4-card.kpi-card {
		margin-left: 16px !important;
	}

	.ob4-row > .ob4-card.kpi-card:first-child {
		margin-left: 0 !important;
	}

	/* 第一行略矮于下两行（不额外压矮） */
	.ob4-row-top {
		flex: 0.85;
	}

	.ob4-row-mid {
		flex: 1.1;
	}

	.ob4-row-bottom {
		flex: 1.1;
	}

	/* 块：按设计图 —— 无顶线、无边框，圆角半透明面板 */
	.ob4-card.kpi-card {
		position: relative;
		flex: 1;
		min-width: 0;
		min-height: 0;
		margin: 0 !important;
		margin-bottom: 0 !important;
		display: flex;
		flex-direction: column;
		justify-content: flex-start !important;
		padding: 10px 14px 8px !important;
		box-sizing: border-box;
		border: none !important;
		border-bottom: none !important;
		border-radius: 12px !important;
		overflow: hidden;
		background: rgba(38, 38, 57, 0.92);
	}

	.ob4-card .kpi-title {
		flex-shrink: 0;
		margin-bottom: 4px;
		font-size: 20px !important;
	}

	.screen-wrapper-1 .ob4-card.kpi-card {
		background: rgba(38, 38, 57, 0.92);
		border-radius: 12px !important;
		border: none !important;
	}

	.screen-wrapper-2 .ob4-card.kpi-card {
		background-color: #fff;
		border: none !important;
		border-radius: 12px !important;
		box-shadow: 0 2px 8px rgba(66, 86, 126, 0.08);
	}

	/* 比 .ob4-card.kpi-card 更高优先级，保证宽比生效 */
	.ob4-card.kpi-card.ob4-prod {
		flex: 1.3 !important;
	}

	.ob4-card.kpi-card.ob4-quality {
		flex: 1.05 !important;
	}

	.ob4-card.kpi-card.ob4-trend {
		flex: 1.15 !important;
	}

	.ob4-card.kpi-card.ob4-eq {
		flex: 1.3 !important;
	}

	.ob4-card.kpi-card.ob4-todo-card {
		flex: 0.95 !important;
	}

	/* 生产概况：五指标横排；环项容器更宽；图标/数字/文案间距收紧 */
	.ob4-prod-row {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 0;
		padding: 0 2px;
	}

	.ob4-kpi-item {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
	}

	/* 加大左边开口环外层容器 */
	.ob4-prod-row .ob4-kpi-ring {
		flex: 1.4;
		min-width: 150px;
	}

	.ob4-kpi-num {
		font-size: 32px;
		font-weight: 700;
		line-height: 1.05;
		margin-top: 2px;
		padding: 20px 0 8px;
	}

	.ob4-kpi-unit {
		font-size: 0.5em;
		font-weight: 500;
		margin-left: 2px;
		opacity: 0.9;
		vertical-align: baseline;
	}

	.ob4-kpi-label {
		font-size: 20px;
		opacity: 0.85;
		margin-top: 0;
		line-height: 1.2;
	}

	.ob4-kpi-label-wrap {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		line-height: 1.3;
		text-align: center;
		font-size: 18px;
		margin-top: 8px;
	}

	/* 开口环容器：配合 openGaugeBg 的 r=60 放大 */
	.ob4-open-ring {
		position: relative;
		width: 190px;
		height: 190px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.ob4-open-ring-bg {
		position: absolute;
		left: 0;
		top: 0;
		right: 0;
		bottom: 0;
	}

	.ob4-open-ring-center {
		position: relative;
		z-index: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		transform: translateY(24px);
		text-align: center;
	}

	.ob4-open-ring-center .ob4-ring-pct {
		font-size: 32px;
		font-weight: 700;
		line-height: 1;
	}

	.ob4-open-ring-center .ob4-kpi-label {
		font-size: 20px;
		margin-top: 12px;
		opacity: 0.85;
	}

	.ob4-open-ring-center .ob4-stat-sub {
		font-size: 20px;
		margin-top: 12px;
	}

	/* 质量闭合环：SVG 描边背景，不再依赖 conic-gradient + padding 挖孔 */
	.ob4-ring,
	.ob4-ring.q {
		width: 120px;
		height: 120px;
		border-radius: 50%;
		padding: 0;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: transparent;
	}

	.ob4-ring.q .ob4-ring-pct {
		font-size: 24px;
	}

	.ob4-ring-inner {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: transparent;
	}

	.screen-wrapper-2 .ob4-ring-inner {
		background: transparent;
	}

	.ob4-ring-pct {
		font-size: 24px;
		font-weight: 700;
		line-height: 1;
	}

	.ob4-chart {
		flex: 1;
		min-height: 0;
		position: relative;
	}

	.ob4-chart /deep/ .lime-echart {
		position: absolute !important;
		left: 0;
		top: 0;
		right: 0;
		bottom: 0;
		width: 100% !important;
		height: 100% !important;
	}

	.ob4-stat-grid {
		flex: 1;
		display: flex;
		flex-wrap: wrap;
		align-content: flex-start;
		padding-top: 4px;
	}

	.ob4-stat {
		width: calc(50% - 4px);
		box-sizing: border-box;
		padding: 8px 10px;
		border-radius: 8px;
		background: rgba(127, 127, 127, 0.08);
		margin: 0 8px 8px 0;
	}

	.ob4-stat:nth-child(2n) {
		margin-right: 0;
	}

	.screen-wrapper-2 .ob4-stat {
		background: #f4f7ff;
	}

	.ob4-stat-wide {
		width: 100%;
		margin-right: 0;
	}

	.ob4-stat-head {
		display: flex;
		align-items: center;
	}

	.ob4-stat-head .ob4-metric-icon {
		margin-right: 8px;
	}

	.ob4-metric-icon {
		width: 28px;
		height: 28px;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		font-size: 16px;
		color: #fff;
	}

	.ob4-metric-icon.lg {
		width: 60px;
		height: 60px;
		font-size: 26px;
		border-radius: 12px;
	}

	.ob4-metric-icon.lg i{
		font-size: 32px;
	}

	.ob4-metric-icon.i-wo {
		background: linear-gradient(135deg, #3b82f6, #2563eb);
	}

	.ob4-metric-icon.i-labor {
		background: linear-gradient(135deg, #22c55e, #16a34a);
	}

	.ob4-metric-icon.i-achv {
		background: linear-gradient(135deg, #38bdf8, #0ea5e9);
	}

	.ob4-metric-icon.i-ontime {
		background: linear-gradient(135deg, #a78bfa, #7c3aed);
	}

	.ob4-metric-icon.i-report {
		background: linear-gradient(135deg, #f59e0b, #d97706);
	}

	.ob4-metric-icon.i-insp {
		background: linear-gradient(135deg, #34d399, #16a34a);
	}

	.ob4-metric-icon.i-maint {
		background: linear-gradient(135deg, #60a5fa, #2563eb);
	}

	.ob4-stat-label {
		font-size: 14px;
		opacity: 0.8;
	}

	.ob4-stat-val {
		font-size: 28px;
		font-weight: 600;
		line-height: 1.2;
		margin-top: 6px;
	}

	.ob4-stat-sub {
		font-size: 14px;
		margin-top: 0;
		line-height: 1.2;
	}

	.ob4-stat-sub.up {
		color: #07a16e;
	}

	.ob4-stat-sub.down {
		color: #ff4b54;
	}

	.ob4-quality-body {
		flex: 1;
		display: flex;
		min-height: 0;
		padding: 0;
		align-items: stretch;
	}

	.ob4-quality-body > .ob4-defect {
		margin-left: 8px;
	}

	.ob4-ring-row {
		flex: 2.6;
		display: flex;
		align-items: center;
		justify-content: space-around;
		min-width: 0;
		height: 100%;
	}

	.ob4-ring-row .ob4-kpi-item {
		justify-content: center;
		height: 100%;
		padding: 2px 0;
	}

	.ob4-defect {
		flex: 1;
		width: 0;
		padding: 2px 0 0;
		display: flex;
		flex-direction: column;
		justify-content: center;
		flex-shrink: 0;
	}

	.ob4-defect-title {
		font-size: 17px;
		margin-bottom: 6px;
		opacity: 0.9;
		font-weight: 600;
	}

	.ob4-defect-row {
		display: flex;
		align-items: center;
		margin-bottom: 6px;
	}

	.ob4-defect-row .ob4-defect-name {
		margin-left: 10px;
	}

	.ob4-defect-row .ob4-defect-pct {
		margin-left: 10px;
	}

	.ob4-defect-rank {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		font-weight: 700;
		color: #fff;
		background: #64748b;
	}

	.ob4-defect-rank.r1 {
		background: #ef4444;
	}

	.ob4-defect-rank.r2 {
		background: #a78bfa;
	}

	.ob4-defect-rank.r3 {
		background: #38bdf8;
	}

	.ob4-defect-rank.r4 {
		background: #f59e0b;
	}

	.ob4-defect-rank.r5 {
		background: #64748b;
	}

	.ob4-defect-name {
		flex: 1;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-size: 17px;
	}

	.ob4-defect-pct {
		font-size: 17px;
		font-weight: 600;
		flex-shrink: 0;
	}

	.ob4-empty {
		opacity: 0.5;
		font-size: 14px;
		padding-top: 12px;
	}

	.ob4-eq-body {
		flex: 1;
		display: flex;
		min-height: 0;
		align-items: center;
		padding-top: 4px;
	}

	.ob4-eq-body > .ob4-eq-counts,
	.ob4-eq-body > .ob4-eq-rates {
		margin-left: 20px;
	}

	.ob4-eq-donut {
		position: relative;
		width: 200px;
		height: 200px;
		flex-shrink: 0;
	}

	.ob4-eq-donut /deep/ .lime-echart {
		position: absolute !important;
		left: 0;
		top: 0;
		right: 0;
		bottom: 0;
		width: 100% !important;
		height: 100% !important;
	}

	.ob4-eq-donut-center {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		width: 70%;
		text-align: center;
		pointer-events: none;
		z-index: 2;
	}

	/* 四态竖排：名称左、数量右 */
	.ob4-eq-counts {
		flex: 0.75;
		display: flex;
		flex-direction: column;
		justify-content: center;
		font-size: 18px;
		min-width: 0;
	}

	.ob4-eq-counts > .ob4-eq-count + .ob4-eq-count {
		margin-top: 14px;
	}

	.ob4-eq-count {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		box-sizing: border-box;
	}

	.ob4-eq-count .ob4-eq-count-num {
		margin-left: 12px;
	}

	.ob4-eq-count-name {
		display: flex;
		align-items: center;
		min-width: 0;
	}

	.ob4-eq-count-name:before {
		content: '';
		display: inline-block;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		margin-right: 8px;
		flex-shrink: 0;
	}

	.ob4-eq-count-num {
		flex-shrink: 0;
		font-weight: 600;
		text-align: right;
	}

	.ob4-eq-count:before {
		display: none;
	}

	.ob4-eq-count.c-run .ob4-eq-count-name:before {
		background: #22d3ee;
	}

	.ob4-eq-count.c-pm .ob4-eq-count-name:before {
		background: #eab308;
	}

	.ob4-eq-count.c-repair .ob4-eq-count-name:before {
		background: #ef4444;
	}

	.ob4-eq-count.c-stop .ob4-eq-count-name:before {
		background: #64748b;
	}

	.ob4-eq-rates {
		flex: 1.05;
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-width: 0;
	}

	.ob4-eq-rates > .ob4-mini + .ob4-mini {
		margin-top: 12px;
	}

	/* 图标在左，右侧名称+数值；圆弧底、圆形图标；上绿下蓝 */
	.ob4-mini {
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 16px 22px;
		border-radius: 999px;
		line-height: 1.3;
	}

	.ob4-mini .ob4-mini-text {
		margin-left: 12px;
	}

	.ob4-mini.mini-insp {
		background: linear-gradient(90deg, rgba(34, 197, 94, 0.45) 0%, rgba(34, 197, 94, 0.12) 70%, rgba(34, 197, 94, 0.09) 100%);
		border: 1px solid rgba(52, 211, 153, 0.15);
	}

	.ob4-mini.mini-maint {
		background: linear-gradient(90deg, rgba(59, 130, 246, 0.45) 0%, rgba(59, 130, 246, 0.12) 70%, rgba(59, 130, 246, 0.09) 100%);
		border: 1px solid rgba(96, 165, 250, 0.15);
	}

	.screen-wrapper-2 .ob4-mini.mini-insp {
		background: linear-gradient(90deg, rgba(34, 197, 94, 0.28) 0%, rgba(34, 197, 94, 0.08) 55%, rgba(34, 197, 94, 0.02) 100%);
		border: 1px solid rgba(34, 197, 94, 0.2);
	}

	.screen-wrapper-2 .ob4-mini.mini-maint {
		background: linear-gradient(90deg, rgba(59, 130, 246, 0.28) 0%, rgba(59, 130, 246, 0.08) 55%, rgba(59, 130, 246, 0.02) 100%);
		border: 1px solid rgba(59, 130, 246, 0.2);
	}

	.ob4-mini .ob4-metric-icon {
		width: 55px;
		height: 55px;
		font-size: 20px;
		border-radius: 50%;
		flex-shrink: 0;
	}

  .ob4-mini .ob4-metric-icon i{
		font-size: 24px;
	}

	.ob4-mini-text {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
	}

	.ob4-mini-name {
		font-size: 18px;
	}

	.ob4-mini-val {
		font-size: 32px;
		font-weight: 700;
		line-height: 1.1;
		margin-top: 4px;
	}

	.ob4-todo-row {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: space-around;
		min-height: 0;
		padding: 4px 0 2px;
	}

	.ob4-todo-item {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.ob4-todo-ring {
		width: 108px;
		height: 108px;
		border-radius: 50%;
		padding: 0;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		background-color: transparent;
	}

	.ob4-todo-ring-inner {
		width: 100%;
		height: 100%;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background: transparent;
	}

	.screen-wrapper-2 .ob4-todo-ring-inner {
		background: transparent;
	}

	.ob4-todo-val {
		font-size: 32px;
		font-weight: 700;
		line-height: 1;
	}

	.ob4-todo-label {
		font-size: 18px;
		opacity: 0.9;
		line-height: 1.2;
		text-align: center;
		margin-top: 8px;
	}

	.ob4-eq-donut-center .ob4-ring-pct {
		font-size: 32px;
    margin: 10px 0;
	}

	.ob4-eq-donut-center .ob4-kpi-label {
		font-size: 18px;
    line-height: 24px;
	}
</style>
