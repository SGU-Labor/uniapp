<template></template>
<script>
	export default {
		onShow: async function() {
			//通过引导页检查token并引导到页面
			//每次打开页面检查登录信息
			
			//获取token
			let token = uni.getStorageSync('token')
			
			//token为空，从未登录过
			if (!token) {
				//跳转登录页面
				uni.redirectTo({
					url: '/pages/login/login'
				})
				return
			}
			
			//token过期并且没有记住密码
			let accountInfo = uni.getStorageSync('accountInfo')
			if (new Date() > token[1] && !accountInfo) {
				//移除token
				uni.removeStorageSync('token')
				//跳转登录页面
				uni.redirectTo({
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
				//重新调用登录方法，刷新token
				const {
					data: res
				} = await uni.$api.login({
					username: accountInfo[0],
					password: accountInfo[1]
				})
			}
			
			//验证通过，跳转主页
			uni.redirectTo({
				url: '/pages/index/index'
			})
		}
	}
</script>