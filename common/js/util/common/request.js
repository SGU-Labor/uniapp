var baseUrl = "/bzb_njwhd";
// #ifdef MP-WEIXIN
baseUrl = "http://jwc.sgu.edu.cn:8001/bzb_njwhd";
// #endif

export default {

	//封装请求
	request(config) {
		// 提示加载中
		uni.showLoading({
			title: "数据加载中..."
		})
		config.url = baseUrl + config.url;
		config.timeout = 20 * 1000;
		return new Promise(function(resolve, reject) {
			uni.request(config).then(response => {
				// 关闭提示
				uni.hideLoading();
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
	},

}