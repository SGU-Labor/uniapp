import Util from '@/common/js/util'
import store from '@/store'

export default {
	async inspectoscope(userForm) {

		//获取token
		let token = uni.getStorageSync('token')

		//token为空，从未登录过
		if (!token) {
			//跳转登录页面
			//判断是否已经在login页面，避免重复跳转
			if(!store.state.isInLogin){
				uni.reLaunch({
					url: '/pages/login/login'
				})
			}
			return
		}

		//token过期并且没有记住密码
		let accountInfo = uni.getStorageSync('accountInfo')
		if (new Date() > token[1] && !accountInfo) {
			//移除token
			uni.removeStorageSync('token')
			//跳转登录页面
			uni.reLaunch({
				url: '/pages/login/login',
				success: function(res) {
					uni.showModal({
						content: "登录信息已过期，请重新登录",
						showCancel: false,
					})
				}
			})
			return
		}

		//token过期并且记住了密码
		if (new Date() > token[1] && accountInfo) {
			//刷新token
			const {
				data: res
			} = await uni.$api.login({
				username: accountInfo[0],
				password: accountInfo[1]
			})
			//存储新token，以及token过期时间戳(每个token有效期4小时)
			uni.setStorageSync("token", [res.data.token, new Date().getTime() + 4 * 60 * 60 * 1000])
		}
	}
}