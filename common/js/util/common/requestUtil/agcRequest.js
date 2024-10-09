import Config from '@/common/js/config'
import Agconnect from '@agconnect/api'
import This from './agcRequest.js'
const {
	AGCFunctionException
} = require('@agconnect/function');
const {
	AGCError
} = require('@agconnect/instance');

// 初始化AGC
Agconnect.instance().configInstance(Config.agConnectConfig)

export default {
	// 华为云函数调用接口
	async agcRequest(config) {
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
			// 设置请求方法名
			let functionCallable = Agconnect.function().wrap(config.function);
			// 设置超时时间
			functionCallable.timeout = (config.timeout ?? Config.defaultTimeout);
			// 发送请求
			functionCallable.call(config.data).then(res => {
				resolve(res.responseBody ? res.responseBody : res)
			}).catch(error => {
				// 运行云函数失败
				if (error instanceof AGCFunctionException || error instanceof AGCError) {
					// 请求失败，进行重试
					if (config.retryCountIndex < config.retryCount) {
						config.retryCountIndex++
						resolve(This.agcRequest(config))
					} else {
						if (config.showFailed == undefined || config.showFailed) {
							// 根据错误码进行处理
							uni.showModal({
								title: "请求失败",
								content: "华为云函数调用失败，请稍后重试",
								showCancel: false
							})
						}
					}
				}
			}).finally(() => {
				if (config.showLoading == undefined || config.showLoading) {
					// 关闭提示
					uni.hideLoading()
				}
			})
		})
	}
}