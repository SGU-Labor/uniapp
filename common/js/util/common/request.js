import store from '@/store'
import Util from '@/common/js/util'

//默认超时时间
var defaultTimeout = 1 * 60 * 1000

export default {
	//通用底层请求
	request(config) {
		//如果没有设置超时时间，默认1分钟
		if (!config.timeout) {
			config.timeout = defaultTimeout;
		}
		return new Promise(function(resolve, reject) {
			uni.request(config).then(response => {
				//请求失败
				if (response[0]) {
					uni.showModal({
						content: "请求失败，请检查网络，稍后重试",
						showCancel: false
					})
				} else {
					resolve(response[1])
				}
			})
		})
	},

	//加上了遮罩层误触处理的请求
	commonRequest(config) {
		//显示遮罩
		store.state.isShowOverlay = true;
		// 提示加载中
		uni.showLoading({
			title: "数据加载中..."
		})
		return new Promise(function(resolve, reject) {
			Util.request(config).then(response => {
				// 关闭提示
				uni.hideLoading();
				// 隐藏遮罩层，恢复其他操作
				store.state.isShowOverlay = false;
				resolve(response.data)
			})
		}).catch(error => {
			reject(error)
		})
	},

	//https请求，使用apifox的网络代理绕过
	apiFoxRequest(config) {
		//如果没有设置超时时间，默认1分钟
		if (!config.timeout) {
			config.timeout = defaultTimeout;
		}
		return new Promise(function(resolve, reject) {
			Util.request({
				url: 'https://web-proxy.apifox.cn/api/v1/request',
				method: 'POST',
				header: {
					'Api-U': config.url,
					'Api-H0': config.header ? Object.entries(config.header).map(([key, value]) => `${key}=${value}`).toString() : '',
					'Api-O0': 'method=' + config.method + ', timeout=' + config.timeout,
				},
				data: config.data
			}).then(response => {
				resolve(response.data)
			})
		}).catch(error => {
			reject(error)
		})
	},

}