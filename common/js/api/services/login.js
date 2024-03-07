import Api from '@/common/js/api'
import Util from '@/common/js/util'
import EmuiUtil from '@/emui/common/util/index.js'

export default {
	// 账号密码登录接口
	passwordLogin(config) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/login?userNo=' + config.username + "&pwd=" + config.password,
				method: 'GET',
				...config
			}).then(response => {
				// 登录成功存储token
				if (response.code == 1) {
					uni.setStorageSync("token", response.data.token)
				}
				resolve(response)
			})
		})
	},

	// 获取二维码key
	getQrloginKey(config) {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://login.work.weixin.qq.com/wwlogin/sso/login/?login_type=CorpApp&appid=wx17acc31323b811e0&redirect_uri=http://jwc.sgu.edu.cn:8001/bzb_njwhd/login/wechatcp&agentid=1000048',
				...config
			}).then(response => {
				resolve(/key=([^"]*)"/.exec(response)[1])
			})
		})
	},

	// 获取二维码状态
	getQrCodeStatus(config) {
		// 由于微信公众平台会检查Referer值，于是通过httpsRequest来修改请求
		return new Promise(function(resolve, reject) {
			Util.agentRequest({
				url: 'https://login.work.weixin.qq.com/wwlogin/monoApi/sso/login/getWebQrCodeStatus?lang=zh_CN&ajax=1&f=json',
				method: 'POST',
				header: {
					'Referer': 'https://login.work.weixin.qq.com/'
				},
				data: '{"webKey":"' + config.key + '"}',
				...config
			}).then(async (response) => {
				if (response) {
					resolve(response.data)
				} else {
					// 睡眠1秒
					await EmuiUtil.threadSleep(1000)
					resolve(Api.getQrCodeStatus(config))
				}
			})
		})
	},

	// 二维码登录
	qrCodeLogin(config) {
		return new Promise(function(resolve, reject) {
			Util.agentRequest({
				url: 'https://httpie.io/app/api/proxy',
				method: 'POST',
				header: {
					'X-Pie-Req-Meta-Url': 'http://jwc.sgu.edu.cn:8001/bzb_njwhd/login/wechatcp?code%3D' + config.code,
					'X-Pie-Req-Meta-Method': 'GET',
					'X-Pie-Req-Meta-Follow-Redirects': 'false'
				},
				...config
			}).then(response => {
				// 获取重定向url
				let redirectURL = decodeURIComponent(response.header["api-h0"].match(/location=([^,]+)/)[1])
				// 截取userType
				let userType = /userType=([^&]+)&/.exec(redirectURL)[1];
				if (userType == 2) {
					// 是学生
					// 截取token
					let token = /token=([^&]+)&userType/.exec(redirectURL)[1];
					// 保存token
					uni.setStorageSync("token", token)
					resolve({
						"isSuccess": true,
						"isStudent": true
					})
				} else {
					// 不是学生
					resolve({
						"isSuccess": true,
						"isStudent": false
					})
				}

			}).catch(error => {
				// 出错
				resolve({
					"isSuccess": false
				})
			})
		})
	},

	// 退出登录
	async exitLogin(config) {
		// 清除存储
		uni.removeStorageSync('token')
		uni.removeStorageSync('accountInfo')

		// 清除userInfo
		let userInfo = await this.getUserInfo()
		uni.removeStorageSync('userInfo')

		// 清除不必要存储的信息
		let completedLabor = uni.getStorageSync("completedLabor:" + userInfo.studentID)
		if (!JSON.stringify(completedLabor).includes("true")) {
			uni.removeStorageSync("completedLabor:" + userInfo.studentID)
		}
	}
}