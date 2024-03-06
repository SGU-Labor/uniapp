import Util from '@/common/js/util'
import Config from '@/common/js/config'
import Store from '@/store'
import CommentJson from 'comment-json'

export default {

	// 将字符串的布尔值转换成布尔类型
	parseObject(JsonObj) {
		for (const key in JsonObj) {
			if (typeof JsonObj[key] === 'object') {
				// 如果值是对象，则递归调用函数
				Config.parseObject(JsonObj[key]);
			} else {
				if (JsonObj[key] == "true") {
					JsonObj[key] = true
				} else if (JsonObj[key] == "false") {
					JsonObj[key] = false
				}
			}
		}
		return JsonObj
	},

	// 获取审核状态
	async getSettingConfig(config) {
		await Util.commonRequest({
			url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/setting/config',
			...config
		}).then(response => {
			if (response) {
				// 解析成json对象，去除注释
				let JsonObj = typeof response === 'object' ? response : CommentJson.parse(response)
				// 将字符串的布尔值转换成布尔类型
				Store.commit('setSettingConfig', Config.parseObject(JsonObj));
			}
		})
	}
}