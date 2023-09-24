import Util from '@/common/js/util'

let app = {}
// #ifdef MP-WEIXIN
app = getApp({
	allowDefault: true
}).$vm
// #endif
// #ifndef MP-WEIXIN
app = getApp({
	allowDefault: true
})
// #endif

export default {
	//验证token是否过期
	isTokenExpired(token) {
		const decoded = jwt_decode(token); // 使用一个JWT解码库，如 "jwt-simple"
		if (!decoded) {
			return true; // 如果无法解码，就认为已经过期
		}

		const now = Date.now();
		return decoded.exp < now; // 如果过期时间小于当前时间，就认为已经过期
	},

	//环境判断，发送真实请求
	async realRequest(config) {
		//添加token
		if (config.header) {
			config.header.token = uni.getStorageSync('token')
		} else {
			config.header = {
				"token": uni.getStorageSync('token')
			}
		}

		//H5支持http请求，直接发送即可
		// #ifdef H5
		return Util.commonRequest(config)
		// #endif

		//微信端由于正式版不允许使用http，所以需要进行判断，是否使用apiFox的云端代理进行绕过
		// #ifdef MP-WEIXIN
		const envVersion = uni.getAccountInfoSync().miniProgram.envVersion;
		if (envVersion === 'develop' || envVersion === 'trial') {
			// 体验版环境与开发版环境
			return await Util.commonRequest(config)
		} else if (envVersion === 'release') {
			// 正式版环境
			return await Util.apiFoxRequest(config)
		} else {
			// 无法确定环境
			return await Util.commonRequest(config)
		}
		// #endif
	},

	//token有效性校验
	async interceptor(config) {
		//不需要校验
		if (config.url.includes("/login")) {
			return await this.realRequest(config)
		}

		let res = await this.realRequest(config)
		//token未过期
		if (!res.Msg.includes("未授权访问")) {
			return res
		}

		//token过期
		let accountInfo = await uni.getStorageSync('accountInfo')
		//token过期并且没有记住密码
		if (!accountInfo) {
			//移除token
			uni.removeStorageSync('token')
			//跳转登录页面
			app.$uni.reLaunch({
				url: '/pages/login/login',
				success() {
					uni.showModal({
						title: '提示',
						content: '登录信息已过期，请重新登录',
					})
				}
			})
			return
		} else {
			//token过期并且记住了密码
			//重新调用登录方法，无感刷新token
			await this.passwordLogin({
				username: accountInfo[0],
				password: accountInfo[1],
				showLoading: false
			})
			//重新请求接口
			return await this.realRequest(config)
		}
	},

	//韶关学院微课堂请求接口
	async sguRequest(config) {
		//初始化请求url
		//H5端为解决跨域使用代理，无需加上域名
		// #ifdef H5
		config.url = "/bzb_njwhd" + config.url
		return Util.commonRequest(config)
		// #endif

		//除了H5端无需加上域名，其他端都需要
		// #ifndef H5
		config.url = "http://jwc.sgu.edu.cn:8001/bzb_njwhd" + config.url;
		// #endif

		//校验token有效性
		return this.interceptor(config)
	}
}