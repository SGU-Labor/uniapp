import store from '@/store'
import Util from '@/common/js/util'
import Config from '@/common/js/config'

export default {
	// 通用底层请求
	request(config) {
		// 初始化重试计数器
		config.retryCount = config.retryCount == undefined ? 0 : config.retryCount
		if (config.showLoading == undefined || config.showLoading) {
			// 提示加载中
			uni.showLoading({
				title: "数据加载中...",
				mask: true
			})
		}
		return new Promise(function(resolve, reject) {
			uni.request(config).then(response => {
				if (config.showLoading == undefined || config.showLoading) {
					if (config.autoCloseLoading == undefined || config.autoCloseLoading || response[0]) {
						// 关闭提示
						uni.hideLoading()
					}
				}
				// 请求失败
				if (response[0]) {
					// 请求失败，进行重试
					if (config.retryCount < Config.defaultRetryCount) {
						config.retryCount++
						resolve(Util.request(config))
					} else {
						// 重试超过次数，抛出错误
						if (config.showFailed == undefined || config.showFailed) {
							uni.showModal({
								content: "请求失败，请检查网络，稍后重试",
								showCancel: false
							})
						}
						reject("request网络请求失败")
					}
				} else {
					resolve(response[1])
				}
			}).catch(error => {
				reject(error)
			})
		})
	},

	// 普通请求，过滤请求详细信息，只取响应体
	commonRequest(config) {
		// 如果没有设置超时时间，默认1分钟
		config.timeout = config.timeout == undefined ? Config.defaultTimeout : config.timeout
		return new Promise(function(resolve, reject) {
			Util.request(config).then(response => {
				resolve(response ? response.data : response)
			}).catch(error => {
				reject(error)
			})
		}).catch(error => {
			console.error(error)
		})
	},

	// https请求，使用apifox的网络代理绕过
	apiFoxRequest(config) {
		// 初始化重试计数器
		config.retryCount = config.retryCount == undefined ? 0 : config.retryCount
		// 如果没有设置超时时间，默认1分钟
		config.timeout = config.timeout == undefined ? Config.defaultTimeout : config.timeout
		return new Promise(function(resolve, reject) {
			Util.request({
				url: 'https:// web-proxy.apifox.cn/api/v1/request',
				method: 'POST',
				header: {
					'Api-U': config.url,
					'Api-H0': config.header ? Object.entries(config.header).map(([key, value]) => `${key}=${value}`).toString() : '',
					'Api-O0': 'method=' + config.method + ', timeout=' + config.timeout,
				},
				data: config.data,
				showLoading: config.showLoading,
				showFailed: config.showFailed,
				autoCloseLoading: config.autoCloseLoading
			}).then(response => {
				// 判断apifox网络代理所发出的请求是否成功
				// 请求失败
				if (!response.header["api-o0"] || response.header["api-o0"].match(/statusCode=(\d+)/)[1] != 200) {
					// 请求失败，进行重试
					if (config.retryCount < Config.defaultRetryCount) {
						config.retryCount++
						resolve(Util.apiFoxRequest(config))
					} else {
						if (config.showFailed == undefined || config.showFailed) {
							uni.showModal({
								content: "请求失败，请检查网络，稍后重试",
								showCancel: false
							})
						}
						reject("apiFox代理的网络请求失败")
					}
				} else {
					resolve(response ? response.data : response)
				}
			}).catch(error => {
				reject(error)
			})
		}).catch(error => {
			console.error(error)
		})
	}
}