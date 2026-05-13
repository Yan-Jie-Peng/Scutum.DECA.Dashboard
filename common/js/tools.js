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
//接口返回message
export function errorMsg(data) { //传入的data是接口返回的data
	let message = data.message ? data.message : data
	let str1 = message.msgContent ? this.$t('Service')[message.msgContent.split('.')[1]] : message;
	let str2 = message.msgInnerContent ? this.$t('Service')[message.msgInnerContent.split('.')[1]] : message;
	return str1 || str2 || message.msgContent || message.msgInnerContent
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