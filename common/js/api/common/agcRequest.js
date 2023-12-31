import store from '@/store'
import Config from '@/common/js/config'
import agconnect from '@agconnect/api'
import {
	decode
} from 'querystring';
const {
	AGCFunctionException
} = require('@agconnect/function');
const {
	AGCError
} = require('@agconnect/instance');

// 初始化AGC
agconnect.instance().configInstance(Config.agConnectConfig)

export default {
	// 华为云函数调用接口
	async agcRequest(config) {
		if (config.showLoading == undefined || config.showLoading) {
			// 提示加载中
			uni.showLoading({
				title: "数据加载中...",
				mask: true
			})
		}
		return new Promise(function(resolve, reject) {
			// 设置请求方法名
			let functionCallable = agconnect.function().wrap(config.function);
			// 如果没有设置超时时间，默认1分钟
			config.timeout = config.timeout == undefined ? Config.defaultTimeout : config.timeout
			// 设置超时时间
			functionCallable.timeout = config.timeout;
			// 发送请求
			functionCallable.call(config.data).then(res => {
				resolve(res ? res.responseBody : res)
			}).catch(error => {
				// 运行云函数失败
				if (error instanceof AGCFunctionException || error instanceof AGCError) {
					if (config.showFailed == undefined || config.showFailed) {
						// 关闭提示
						uni.hideLoading()
						// 根据错误码进行处理
						uni.showModal({
							title: "请求失败",
							content: "华为云函数调用失败，请稍后重试",
							showCancel: false
						})
					}
				}
			}).finally(() => {
				if (config.showLoading == undefined || config.showLoading) {
					if (config.autoCloseLoading == undefined || config.autoCloseLoading) {
						// 关闭提示
						uni.hideLoading()
					}
				}
			})
		})
	}
}