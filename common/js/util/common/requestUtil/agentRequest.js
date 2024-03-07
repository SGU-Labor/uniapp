import Store from '@/store'
import Util from '@/common/js/util'

export default {
	// 返回代理请求
	async agentRequest(config) {
		if (Store.state.settingConfig.requestAgent == "apifox") {
			return Util.apiFoxRequest(config)
		} else if (Store.state.settingConfig.requestAgent == "httpie") {
			return Util.httpieRequest(config)
		} else {
			//默认使用apiFoxRequest，在国内，比较快
			return Util.apiFoxRequest(config)
		}
	}
}