import Util from '@/common/js/util'
import Config from '@/common/js/config'
import Store from '@/store'
import commentJson from 'comment-json'

export default {

	// 解析json字符串
	parseObject(obj) {
		for (const key in commentJson.parse(JSON.stringify(obj))) {
			if (typeof obj[key] === 'object') {
				// 如果值是对象，则递归调用函数
				Config.parseObject(obj[key]);
			} else {
				if (obj[key] == "true") {
					obj[key] = true
				} else if (obj[key] == "false") {
					obj[key] = false
				}
			}
		}
		return obj
	},

	// 获取审核状态
	async getSettingConfig(config) {
		await Util.commonRequest({
			url: 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/setting/config',
			...config
		}).then(response => {
			if (response) {
				Store.state.settingConfig = Config.parseObject(response)
			}
		})
	}
}