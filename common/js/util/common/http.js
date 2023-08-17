import {
	$http
} from '@escook/request-miniprogram'

uni.$http = $http
$http.baseUrl = "http://jwc.sgu.edu.cn:8001/bzb_njwhd"
$http.beforeRequest = function(options) {
	// 提示加载中
	uni.showLoading({
		title: "数据加载中..."
	})

	// const token = "tt"
	if (options.url.indexOf('/login/') == -1) {
		// 请求头添加token
		const token = uni.getStorageSync('token');
		options.header = {
			token
		}
	}
}
// 响应拦截器
$http.afterRequest = function(res) {
	// 关闭提示
	uni.hideLoading();
}