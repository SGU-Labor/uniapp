import Store from '@/store'
import Util from '@/common/js/util'

export default {
	// 返回代理请求
	async agentRequest(config) {
		// 如果没有定义请求requestAgent，则默认使用全局requestAgent
		if (config.requestAgent == undefined) {
			config.requestAgent = Store.state.settingConfig.requestAgent
		}

		if (config.requestAgent == "apifox") {
			return Util.apiFoxRequest(config)
		}

		if (config.requestAgent == "httpie") {
			return Util.httpieRequest(config)
		}

		// 默认使用apifox
		return Util.apiFoxRequest(config)
	}
}