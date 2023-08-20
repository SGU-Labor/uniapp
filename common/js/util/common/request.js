var baseUrl = "/bzb_njwhd";
// #ifdef MP-WEIXIN
baseUrl = "http://jwc.sgu.edu.cn:8001/bzb_njwhd";
// #endif

export default {

	//封装请求
	request(config) {
		config.url = baseUrl + config.url;
		return new Promise(function(resolve, reject) {
			uni.request(config).then(response => {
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


	//检查服务器状态
	async checkServer() {
		await uni.request({
			url: baseUrl + '/login',
			fail: (res) => {
				uni.showModal({
					content: "连接校园服务器失败，请稍后重试",
					showCancel: false
				})
				// #ifdef MP-WEIXIN
				//退出小程序
				wx.exitMiniProgram()
				// #endif
			}
		});
	}

}