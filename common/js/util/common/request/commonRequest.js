import Config from '@/common/js/config'
import Util from '@/common/js/util'

export default {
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
	}
}