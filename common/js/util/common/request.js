import Request from '@/common/js/util/common/request.js'
import Config from '@/common/js/config'

export default {
	// 通用底层请求
	request(config) {
		// 初始化重试次数
		config.retryCount = config.retryCount ?? Config.defaultRetryCount
		// 初始化重试计数器
		config.retryCountIndex = config.retryCountIndex ?? 0
		if (config.showLoading == undefined || config.showLoading) {
			// 提示加载中
			uni.showLoading({
				title: "数据加载中...",
				mask: true
			})
		}

		return new Promise(function(resolve, reject) {
			wx.request({
				url: config.url,
				method: config.method,
				header: config.header,
				data: config.data,
				redirect: config.redirect,
				timeout: (config.timeout ?? Config.defaultTimeout),

				success(res) {
					// 关闭提示
					if (config.showLoading == undefined || config.showLoading) {
						uni.hideLoading()
					}
					resolve(res)
				},

				fail(res) {
					console.log("请求失败")
				},

				complete(res) {
					// 请求失败
					if (res.errMsg.includes('fail')) {
						// 进行重试
						if (config.retryCountIndex < config.retryCount) {
							config.retryCountIndex++
							console.log("开始第" + config.retryCountIndex + "次重试")
							resolve(Request.request(config))
						} else {
							// 关闭提示
							if (config.showLoading == undefined || config.showLoading) {
								uni.hideLoading()
							}
							// 重试超过次数，抛出错误
							if (config.showFailed == undefined || config.showFailed) {
								uni.showModal({
									content: "请求失败，请检查网络，稍后重试",
									showCancel: false
								})
							}
							reject("所有网络请求均失败")
						}
					}
				}
			})
		})
	}
}