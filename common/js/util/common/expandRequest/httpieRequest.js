import Util from '@/common/js/util'
import Config from '@/common/js/config'

export default {
	// 尽量不要直接使用该函数，请使用agentRequest
	// https请求，使用httpie的网络代理绕过(支持拦截重定向)
	httpieRequest(config) {
		// 初始化重试计数器
		config.retryCount = config.retryCount == undefined ? 0 : config.retryCount
		// 如果没有设置超时时间
		config.timeout = config.timeout == undefined ? Config.defaultTimeout : config.timeout
		return new Promise(function(resolve, reject) {
			Util.request({
				url: 'https://httpie.io/app/api/proxy',
				method: 'POST',
				header: {
					'X-Pie-Req-Meta-Url': config.url,
					'X-Pie-Req-Meta-Method': config.method,
					'X-Pie-Req-Meta-Ssl-Verify': config.sslVerify == undefined ? "true" : config.sslVerify.toString(),
					'X-Pie-Req-Meta-Follow-Redirects': config.redirect == undefined ? "true" : config.redirect.toString(),
					...(config.header && Object.keys(config.header).reduce((acc, key) => ({
						...acc,
						["X-Pie-Req-Header-" + key]: config.header[key]
					}), {}))
				},
				data: config.data,
				showLoading: config.showLoading,
				showFailed: config.showFailed,
				autoCloseLoading: config.autoCloseLoading
			}).then(response => {
				// 判断httpie网络代理所发出的请求是否成功
				// 请求失败
				if (response.statusCode != 200) {
					// 请求失败，进行重试
					if (config.retryCount < Config.defaultRetryCount) {
						config.retryCount++
						resolve(Util.httpieRequest(config))
					} else {
						if (config.showFailed == undefined || config.showFailed) {
							uni.showModal({
								content: "请求失败，请检查网络，稍后重试",
								showCancel: false
							})
						}
						reject("httpie代理的网络请求失败")
					}
				} else {
					resolve(response.data ? response.data : response)
				}
			}).catch(error => {
				reject(error)
			})
		}).catch(error => {
			console.error(error)
		})
	}
}