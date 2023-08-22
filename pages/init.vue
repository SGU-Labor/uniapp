<template>
	<!-- 这个页面如果换成nvue，iPhoneXsMax启动时间在7-8秒。vue只需要1-2秒，nvue反而变慢了，就算重新建一个空白nvue文件也要7-8秒启动时间，与页面里写了什么东西无关 -->
	<view class="loading" :style="[$em.$getThemeStyle(['bg-color-1'])]" @touchmove.stop.prevent>
		<view class="loading-box" :class="{'loaded': !loading}">
			<view class="square-gradient">
				<view class="gradient" :style="[$em.$getThemeStyle(['bg-color-3'])]" v-for="(item, index) in 9" :key="index"></view>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		mapMutations
	} from 'vuex'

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
		data() {
			return {
				loading: true
			}
		},
		created() {
			this.$em = app.$em
		},
		methods: {
			async tokenInterceptor() {
				//获取token
				let token = uni.getStorageSync('token')

				//token为空，从未登录过
				if (!token) {
					//跳转登录页面
					this.redirectTo('/pages/login/login')
					return false
				}

				//token过期并且没有记住密码
				let accountInfo = uni.getStorageSync('accountInfo')
				if (new Date() > token[1] && !accountInfo) {
					//移除token
					uni.removeStorageSync('token')
					//跳转登录页面
					this.redirectTo('/pages/login/login', '登录信息已过期，请重新登录')
					return false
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

				//验证通过
				return true
			},
			redirectTo(url, message) {
				// 增加一个loading消除的过渡效果，让跳转看起来更生动
				this.loading = false
				// 配合过渡效果
				setTimeout(() => {
					// 在App-nvue使用预加载页面可以避免闪烁
					if (!message) {
						app.$reLaunch(decodeURIComponent(url))
					} {
						app.$reLaunchAndShowMessage(decodeURIComponent(url), message)
					}
				}, 250)
			}
		},
		async onLoad(options) {
			//等待
			await app.$threadSleep(1000)

			//处理拦截器
			if (!await this.tokenInterceptor()) {
				// 验证失败
				return
			}

			// 验证通过，跳转页面
			// 获取要跳转的页面路径，如果没有则返回首页路径
			let redirectPath = options.redirect || '/pages/index/index'

			// 跳转页面
			this.redirectTo(redirectPath)
		},
	}
</script>

<style>
	.loading {
		position: fixed;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		z-index: 10;
		opacity: 1;
	}

	.loading-box {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		opacity: 1;
		transition-property: opacity;
		transition-duration: 0.25s;
	}

	.loaded {
		opacity: 0;
	}
</style>

<style>
	.square-gradient {
		display: flex;
		flex-wrap: wrap;
		position: relative;
		width: 60px;
		height: 60px;
		box-sizing: border-box;
	}

	.gradient {
		width: 20px;
		height: 20px;
		border-radius: 5px;
	}

	.gradient {
		animation: gradient 1s infinite linear;
	}

	.square-gradient .gradient:nth-child(1) {
		animation-delay: -1.0s;
	}

	.square-gradient .gradient:nth-child(2) {
		animation-delay: -0.9s;
	}

	.square-gradient .gradient:nth-child(3) {
		animation-delay: -0.8s;
	}

	.square-gradient .gradient:nth-child(4) {
		animation-delay: -0.9s;
	}

	.square-gradient .gradient:nth-child(5) {
		animation-delay: -0.8s;
	}

	.square-gradient .gradient:nth-child(6) {
		animation-delay: -0.7s;
	}

	.square-gradient .gradient:nth-child(7) {
		animation-delay: -0.8s;
	}

	.square-gradient .gradient:nth-child(8) {
		animation-delay: -0.7s;
	}

	.square-gradient .gradient:nth-child(9) {
		animation-delay: -0.6s;
	}

	@keyframes gradient {
		0% {
			transform: scale(1.0);
		}

		50% {
			transform: scale(0.1);
		}

		100% {
			transform: scale(1.0);
		}
	}
</style>