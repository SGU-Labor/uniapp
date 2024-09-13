import Config from '@/common/js/config'
import Request from '@/common/js/util/common/request.js'

export default {
	// 普通请求，过滤请求详细信息，只取响应体
	async commonRequest(config) {
		// 如果没有设置超时时间
		config.timeout = config.timeout || Config.defaultTimeout
		return new Promise(function(resolve, reject) {
			Request.request(config).then(response => {
				resolve(response.data ? response.data : response)
			}).catch(error => {
				reject(error)
			})
		}).catch(error => {
			console.error(error)
		})
	}
}