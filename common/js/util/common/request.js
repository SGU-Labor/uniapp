export default {
	request(config) {
		let baseUrl = "/bzb_njwhd"
		// #ifdef MP-WEIXIN
		baseUrl = "http://jwc.sgu.edu.cn:8001/bzb_njwhd"
		// #endif
		config.url = baseUrl + config.url;
		return new Promise(function(resolve, reject) {
			uni.request(config).then(response => {
				console.log(response)
				//请求失败
				if (response[0]) {
					uni.showModal({
						content: "请求失败，请检查网络，稍后重试",
						showCancel: false
					})
				} else {
					resolve(response)
				}
			})
		}).catch(error => {
			reject(error)
		})
	}
}