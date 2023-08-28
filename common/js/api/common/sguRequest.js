import Util from '@/common/js/util'

// 初始化请求前缀
var baseUrl = "/bzb_njwhd";
// #ifdef MP-WEIXIN
baseUrl = "http://jwc.sgu.edu.cn:8001/bzb_njwhd";
// #endif

export default {
	//韶关学院服务器接口
	async sguRequest(config) {
		config.url = baseUrl + config.url;
		return new Promise(function(resolve, reject) {
			Util.request(config).then(response => {
				resolve(response.data)
			})
		}).catch(error => {
			reject(error)
		})
	}
}