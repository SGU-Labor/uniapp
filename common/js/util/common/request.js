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
			console.log(config)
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
	}
}