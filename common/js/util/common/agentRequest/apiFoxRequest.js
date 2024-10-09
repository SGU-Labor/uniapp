import Config from '@/common/js/config'
import Request from '@/common/js/util/common/request.js'
import This from './apiFoxRequest.js'

export default {
	// 尽量不要直接使用该函数，请使用agentRequest
	// http->https请求，使用apifox的网络代理绕过
	request(config) {
		// 初始化重试次数
		config.retryCount = config.retryCount ?? Config.defaultRetryCount
		// 初始化重试计数器
		config.retryCountIndex = config.retryCountIndex ?? 0
		return new Promise(function(resolve, reject) {
			Request.request({
				url: 'https://web-proxy.apifox.cn/api/v1/request',
				method: 'POST',
				header: {
					'Api-U': config.url,
					'Api-H0': config.header ? Object.entries(config.header).map(([key, value]) => `${key}=${value}`).join(', ') : '',
					'Api-O0': 'method=' + config.method + ', timeout=' + (config.timeout ?? Config.defaultTimeout),
				},
				data: config.data,
				timeout: (config.timeout ?? Config.defaultTimeout),
				showLoading: config.showLoading,
				showFailed: config.showFailed,
				retryCount: 0
			}).then(response => {
				// 判断apifox网络代理所发出的请求是否成功
				// 请求成功
				if ((response.header["api-o0"] && response.header["api-o0"].match(/statusCode=(\d+)/)[1] == 200) || (response.header["Api-O0"] && response.header["Api-O0"].match(/statusCode=(\d+)/)[1] == 200)) {
					resolve(response.data ? response.data : response)
				} else {
					// 请求失败，进行重试
					if (config.retryCountIndex < config.retryCount) {
						config.retryCountIndex++
						resolve(This.request(config))
					} else {
						if (config.showFailed == undefined || config.showFailed) {
							uni.showModal({
								content: "请求失败，请检查网络，稍后重试",
								showCancel: false
							})
						}
						reject("apiFox代理的网络请求失败")
					}
				}
			}).catch(error => {
				reject(error)
			})
		}).catch(error => {
			console.error(error)
		})
	}
}