import store from '@/store'

export default {
	//通用请求
	request(config) {
		//显示遮罩
		store.state.isShowOverlay = true;
		// 提示加载中
		uni.showLoading({
			title: "数据加载中..."
		})
		//如果没有设置超时时间，默认1分钟
		if (!config.timeout) {
			config.timeout = 1 * 60 * 1000;
		}
		return new Promise(function(resolve, reject) {
			uni.request(config).then(response => {
				// 关闭提示
				uni.hideLoading();
				// 隐藏遮罩层，恢复其他操作
				store.state.isShowOverlay = false;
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
}