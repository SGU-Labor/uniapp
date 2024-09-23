import Store from '@/store'
import AgentRequest from '@/common/js/util/common/agentRequest'
import Config from '@/common/js/config'
import This from './agentRequest.js'

export default {
	// 检查第三方代理连通性
	async checkAgentRequest() {
		for (let agent in AgentRequest) {
			let res = await AgentRequest[agent]({
				url: Store.state.settingConfig.connectCheckUrl,
				method: 'GET',
				retryCount: Config.defaultRetryCount,
				showLoading: false,
				showFailed: false,
				timeout: 1000
			})
			if (res != undefined) {
				return agent
			}
		}
		uni.showModal({
			content: "检测第三方代理连通性均失败，尝试使用默认代理",
			showCancel: false
		})
		// 都失败尝试使用apifox
		return "apifox"
	},

	// 返回代理请求
	async agentRequest(config) {
		// 自动检测代理设置为全局代理
		if (Store.state.settingConfig.requestAgent == 'auto') {
			Store.state.settingConfig.requestAgent = await This.checkAgentRequest()
		}

		// 如果没有指定请求代理，则默认使用全局代理
		if (config.requestAgent == undefined) {
			config.requestAgent = Store.state.settingConfig.requestAgent
		}

		return AgentRequest[config.requestAgent](config)
	}
}