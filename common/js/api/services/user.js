import Util from '@/common/js/util'

export default {
	//登录接口
	login(userForm) {
		return new Promise(function(resolve, reject) {
			Util.request({
				url: '/login',
				method: 'GET',
				data: {
					userNo: userForm.username,
					pwd: userForm.password
				},
			}).then(response => {
				//登录成功存储token
				if (response[1].data.code == 1) {
					//存储token，以及token过期时间戳(单个token有效期4小时)
					uni.setStorageSync("token", [response[1].data.data.token, new Date().getTime() + 4 * 60 * 60 * 1000])
				}
				resolve(response[1])
			})
		}).catch(error => {
			reject(error)
		})
	},
	
	//获取用户信息
	getUserInfo() {
		return new Promise(function(resolve, reject) {
			Util.request({
				url: '/student/my',
				method: 'POST',
				header: {
					'token': uni.getStorageSync('token')[0]
				}
			}).then(response => {
				resolve(response[1])
			})
		}).catch(error => {
			reject(error)
		})
	}
}