import Vue from 'vue'
import moment from '@/common/js/moment.js'
//获取是否有按钮权限
export function hasBtn(data) {
	let btnList = uni.getStorageSync("btnList")
	if (btnList.indexOf(data) >= 0) {
		return true
	} else {
		return false
	}
}
// 统一取业务响应体（$http 返回 res，uni.request 返回 e0）
export function getApiBody(res) {
	return res && res.data != null ? res.data : res
}

export function isApiSuccess(res) {
	const body = getApiBody(res)
	return body && body.Status == 200
}

export function getApiData(res) {
	const body = getApiBody(res)
	if (!body) return null
	const data = body.Data
	if (data == null || data === 'null') return null
	return data
}

//接口返回message
export function errorMsg(data) {
	const body = getApiBody(data)
	const exMsg = body.ExMsg
	const exInnerMsg = body.ExInnerMsg
	const str1 = exMsg && exMsg.indexOf('.') > -1 ? this.$t('Service')[exMsg.split('.')[1]] : null
	const str2 = exInnerMsg && exInnerMsg.indexOf('.') > -1 ? this.$t('Service')[exInnerMsg.split('.')[1]] : null
	return str1 || str2 || exMsg || exInnerMsg || body.Message || data
}

//获取文件路径(传入接口返回的文件Attachment)
export function getPathByFile(file) {
	if (!file) {
		return
	}
	let ServerPath = file.ServerPath
	if (!ServerPath) {
		return
	}
	let newPath = ""
	let FileName = file.ServerFileName ? file.ServerFileName : file.FileName
	let name = FileName + file.FileType
	if (ServerPath.indexOf(name) == -1 && FileName && file.FileType) {
		newPath = this.$getPathByServerPath(ServerPath) + name
	} else {
		newPath = this.$getPathByServerPath(ServerPath)
	}
	return newPath
}
//获取文件路径(传入接口返回的ServerPath)
export function getPathByServerPath(ServerPath) {
	let baseFileURL = uni.getStorageSync("ConfigHttpIP") + "/"
	if (!ServerPath) {
		return
	}
	return baseFileURL + ServerPath.replace("/Upload/Attachment", "Files")
}
//生成一个范围的随机数
export function getRandomInRange(min, max) {
	return parseFloat((Math.random() * (max - min) + min).toFixed(2))
}
//获取两个日期直接所有的日期
export function getDaysBetween(startDate, endDate) {
	let daysList = [];
	let SDate = moment(startDate);
	let EDate = moment(endDate);
	let xt;
	daysList.push(SDate.format("YYYY-MM-DD"));
	while (SDate.add(1, "days").isBefore(EDate)) { // 注意这里add方法处理后SDate对象已经改变。      
		daysList.push(SDate.format("YYYY-MM-DD"));
	}
	daysList.push(EDate.format("YYYY-MM-DD"));
	return daysList
}
//将数组arr里面的属性值相同的合并到一个list里面
export function groupArr(arr, property) {
	const groups = arr.reduce((groups, item) => {
		const key = item[property];
		if (!groups[key]) {
			groups[key] = [];
		}
		groups[key].push(item);
		return groups;
	}, {})
	return groups
}
//随机生成颜色值
 export function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
//显示千分位数，精确到小数点后面位数
export function safeFormatNumber(num, decimals = 2) {
  // 1. 容错处理：处理 null, undefined, NaN
  if (num === null || num === undefined || isNaN(Number(num))) {
    return '0.' + '0'.repeat(decimals);
  }

  // 2. 强制转为浮点数，并使用 toFixed 锁定小数位数
  // toFixed 属于 ECMAScript 1 基础规范，在任何古董电视机上都绝对支持
  let fixedNum = Number(num).toFixed(decimals);

  // 3. 用小数点拆分整数部分和小数部分
  const parts = fixedNum.split(".");
  
  // 4. 对整数部分使用正则添加千分位逗号
  // 该正则只匹配字符位置，不依赖高级浏览器特性，老旧内核能完美执行
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  
  // 5. 如果有小数部分则拼接，没有（decimals=0）则只返回整数
  return parts.length > 1 ? parts.join(".") : parts[0];
}