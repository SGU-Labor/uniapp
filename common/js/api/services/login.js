import Api from '@/common/js/api'
import Util from '@/common/js/util'

export default {
	//登录成功后存储token
	saveToken(token) {
		//存储token，以及token过期时间戳(单个token有效期4小时 减去15分钟，增加容错时间)
		uni.setStorageSync("token", [token, new Date().getTime() + 4 * 60 * 60 * 1000 - 15 * 60 * 1000])
	},

	//账号密码登录接口
	passwordLogin(userForm) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/login?userNo=' + userForm.username + "&pwd=" + userForm.password,
				method: 'GET'
			}).then(response => {
				//登录成功存储token
				if (response.code == 1) {
					Api.saveToken(response.data.token)
				}
				resolve(response)
			})
		})
	},

	//获取二维码key
	getQrloginKey() {
		return new Promise(function(resolve, reject) {
			Util.commonRequest({
				url: 'https://login.work.weixin.qq.com/wwlogin/sso/login/?login_type=CorpApp&appid=wx17acc31323b811e0&redirect_uri=http://jwc.sgu.edu.cn:8001/bzb_njwhd/login/wechatcp&agentid=1000048'
			}).then(response => {
				resolve(/key=([^"]*)"/.exec(response)[1])
			})
		})
	},

	//获取二维码状态
	getQrCodeStatus(key) {
		//由于微信公众平台会检查Referer值，于是通过httpsRequest来修改请求
		return new Promise(function(resolve, reject) {
			Util.apiFoxRequest({
				url: 'https://login.work.weixin.qq.com/wwlogin/monoApi/sso/login/getWebQrCodeStatus?lang=zh_CN&ajax=1&f=json',
				method: 'POST',
				header: {
					'Referer': 'https://login.work.weixin.qq.com/'
				},
				data: '{"webKey":"' + key + '"}',
				showLoading: false
			}).then(response => {
				resolve(response)
			})
		})
	},

	//二维码登录
	qrCodeLogin(code) {
		return new Promise(function(resolve, reject) {
			Api.agcRequest({
				function: 'sgu-common-https-proxy-$latest',
				data: {
					url: 'http://jwc.sgu.edu.cn:8001/bzb_njwhd/login/wechatcp?code=' + code,
					method: "GET",
				}
			}).then(response => {
				response = JSON.parse(response.replace('null', '"null"'))
				//获取重定向url
				let redirectURL = response.header.Location[0]
				//截取token
				let token = /token=([^&]+)&userType/.exec(redirectURL)[1];
				//保存token
				Api.saveToken(token)
				//返回true
				resolve(true)
			}).catch(error => {
				resolve(false)
			})
		})
	},

	//退出登录
	exitLogin(studentID) {
		//清除存储
		uni.removeStorageSync('token')
		uni.removeStorageSync('accountInfo')
		uni.removeStorageSync('userInfo')
		
		//清除不必要存储的信息
		let completedLabor = uni.getStorageSync("completedLabor:" + studentID)
		if (!JSON.stringify(completedLabor).includes("true")) {
			uni.removeStorageSync("completedLabor:" + studentID)
		}
	}
}