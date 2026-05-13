/* eslint-disable */
export const customPrintJson = {
	panels: [
		{
			index: 0,
			height: 297,
			width: 210,
			paperHeader: 45,
			paperFooter: 780,
      printElements: [
        {
					options: {
						left: 175.5,
						top: 100,
						// height: 27,
						width: 259,
						title: "拖拽配置打印模板",
						fontSize: 15,
						// fontWeight: "600",
						// textAlign: "center",
            // lineHeight: 26,
            // styler:function(value,options,target,templateData){ return {color:'red'} },
            // formatter:function(title,value,options,templateData,target){ return value=='12345'?'测试':value; },//格式化函数
					},
					printElementType: { title: "自定义文本", type: "text" }
				},
				// {
				// 	options: {
				// 		left: 10.5,
				// 		top: 25.5,
				// 		height: 13,
				// 		width: 52,
				// 		title: "页眉",
				// 		textAlign: "center"
				// 	},
				// 	printElementType: { title: "自定义文本", type: "text" }
				// },
				// {
				// 	options: {
				// 		left: 525,
				// 		top: 784.5,
				// 		height: 13,
				// 		width: 63,
				// 		title: "页尾",
				// 		textAlign: "center"
				// 	},
				// 	printElementType: { title: "自定义文本", type: "text" }
				// },
			],
			// paperNumberLeft: 565.5,
			// paperNumberTop: 819
		}
	]
};
