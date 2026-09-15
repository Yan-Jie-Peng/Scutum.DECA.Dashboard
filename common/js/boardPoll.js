/**
 * 看板轮询控制器：防并发 + 失败指数退避。
 * baseInterval 可为 number 或 () => number（毫秒）。
 */
export function createBoardPoll(baseInterval, options = {}) {
	const maxInterval = options.maxInterval != null ? options.maxInterval : 5 * 60 * 1000
	let timer = null
	let inFlight = false
	let failStreak = 0
	let stopped = false

	function resolveBase() {
		const v = typeof baseInterval === 'function' ? baseInterval() : baseInterval
		return v > 0 ? v : 60000
	}

	function nextDelay(ok) {
		if (ok) {
			failStreak = 0
			return resolveBase()
		}
		failStreak += 1
		const exp = Math.min(failStreak, 5)
		return Math.min(resolveBase() * Math.pow(2, exp), maxInterval)
	}

	function clear() {
		if (timer) {
			clearTimeout(timer)
			timer = null
		}
	}

	return {
		clear,
		stop() {
			stopped = true
			clear()
			inFlight = false
		},
		/** 页面重新展示时调用 */
		resume() {
			stopped = false
			failStreak = 0
		},
		/** @returns {boolean} false 表示已有请求在飞或已停止，调用方应直接 return */
		begin() {
			if (stopped || inFlight) return false
			inFlight = true
			return true
		},
		/**
		 * 结束本次请求并安排下一次。
		 * @param {boolean} ok 是否成功
		 * @param {Function} runAgain 下一次要执行的函数
		 */
		finish(ok, runAgain) {
			inFlight = false
			if (ok && typeof options.onSuccess === 'function') {
				try {
					options.onSuccess()
				} catch (e) {}
			}
			if (stopped || typeof runAgain !== 'function') return
			clear()
			timer = setTimeout(() => {
				if (!stopped) runAgain()
			}, nextDelay(!!ok))
		},
		get inFlight() {
			return inFlight
		},
		get stopped() {
			return stopped
		}
	}
}

/**
 * 安全更新 ECharts：已有实例只 setOption，避免重复 init。
 */
export function safeSetChartOption(chartsMap, key, chartNode, echartsLib, option, onReady) {
	const opts = Object.assign({ animation: false }, option || {})
	if (chartsMap[key] && typeof chartsMap[key].setOption === 'function') {
		chartsMap[key].setOption(opts, { lazyUpdate: true })
		if (typeof onReady === 'function') onReady(chartsMap[key])
		return
	}
	if (!chartNode || typeof chartNode.init !== 'function') return
	chartNode.init(echartsLib, chart => {
		chart.setOption(opts)
		chartsMap[key] = chart
		if (typeof onReady === 'function') onReady(chart)
	})
}
