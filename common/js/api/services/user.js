import Api from '@/common/js/api'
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
	//登录接口
	login(userForm) {
		return new Promise(function(resolve, reject) {
			Api.sguRequest({
				url: '/login?userNo=' + userForm.username + "&pwd=" + userForm.password,
				method: 'GET'
			}).then(response => {
				//登录成功存储token
				if (response.code == 1) {
					//存储token，以及token过期时间戳(单个token有效期4小时 减去15分钟，增加容错时间)
					uni.setStorageSync("token", [response.data.token, new Date().getTime() + 4 * 60 * 60 * 1000 - 15 * 60 * 1000])
				}
				resolve(response)
			})
		})
	},

	//获取用户信息
	getUserInfo() {
		return new Promise(function(resolve, reject) {
			//获取userInfo
			let userInfo = uni.getStorageSync('userInfo')

			//userInfo不为空，直接返回用户信息
			if (userInfo) {
				resolve(userInfo)
			} else {
				Api.sguRequest({
					url: '/student/my',
					method: 'POST',
					header: {
						'token': uni.getStorageSync('token')[0]
					}
				}).then(response => {
					//登录成功存储用户信息
					if (response.code == 1) {
						uni.setStorageSync("userInfo", response.data[0])
					}
					resolve(response.data[0])
				})
			}
		})
	},

	//退出登录
	exitLogin() {
		//清除存储
		uni.removeStorageSync('token')
		uni.removeStorageSync('accountInfo')
		uni.removeStorageSync('userInfo')
	}
}