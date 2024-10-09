import Config from '@/common/js/config'
import Request from '@/common/js/util/common/request.js'
import This from './httpieRequest.js'

export default {
	// 尽量不要直接使用该函数，请使用agentRequest
	// http->https请求，使用httpie的网络代理绕过(支持拦截重定向)
	request(config) {
		// 初始化重试次数
		config.retryCount = config.retryCount ?? Config.defaultRetryCount
		// 初始化重试计数器
		config.retryCountIndex = config.retryCount ?? 0
		return new Promise(function(resolve, reject) {
			Request.request({
				url: 'https://httpie.io/app/api/proxy',
				method: 'POST',
				header: {
					'X-Pie-Req-Meta-Url': config.url,
					'X-Pie-Req-Meta-Method': config.method,
					'X-Pie-Req-Meta-Ssl-Verify': config.sslVerify == undefined ? "true" : config.sslVerify.toString(),
					'X-Pie-Req-Meta-Follow-Redirects': config.redirect == "manual" ? "false" : "true",
					...(config.header && Object.keys(config.header).reduce((acc, key) => ({
						...acc,
						["X-Pie-Req-Header-" + key]: config.header[key]
					}), {}))
				},
				data: config.data,
				timeout: (config.timeout ?? Config.defaultTimeout),
				showLoading: config.showLoading,
				showFailed: config.showFailed,
				retryCount: 0
			}).then(response => {
				// 判断httpie网络代理所发出的请求是否成功
				// 请求成功
				if (response.statusCode == 200) {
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
						reject("httpie代理的网络请求失败")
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