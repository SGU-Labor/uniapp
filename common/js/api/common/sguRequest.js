import Util from '@/common/js/util'
import Api from '@/common/js/api'

export default {
	//http请求
	async httpRequest(config) {
		return new Promise(function(resolve, reject) {
			Util.request(config).then(response => {
				resolve(response.data)
			})
		}).catch(error => {
			reject(error)
		})
	},

	//https请求，使用华为云函数绕过
	async httpsRequest(config) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-common-https-proxy-$latest',
				data: {
					url: config.url,
					method: config.method === "" ? "GET" : config.method,
					header: config.header,
					data: config.data,
					timeout: config.timeout
				}
			}).then(response => {
				response = JSON.parse(response.replace('null', '"null"'))
				resolve(JSON.parse(response.body))
			})
		})
	},

	//韶关学院微课堂请求接口
	async sguRequest(config) {
		//初始化请求url
		//H5端为解决跨域使用代理，无需加上域名
		// #ifdef H5
		config.url = "/bzb_njwhd" + config.url
		return this.httpRequest(config)
		// #endif

		//微信端由于正式版不允许使用http，所以需要进行判断
		// #ifdef MP-WEIXIN
		config.url = "http://jwc.sgu.edu.cn:8001/bzb_njwhd" + config.url;
		const envVersion = uni.getAccountInfoSync().miniProgram.envVersion;
		if (envVersion === 'develop' || envVersion === 'trial') {
			// 体验版环境与开发版环境
			return this.httpRequest(config)
		} else if (envVersion === 'release') {
			// 正式版环境
			return this.httpsRequest(config)
		} else {
			// 无法确定环境
			return this.httpRequest(config)
		}
		// #endif
	}
}