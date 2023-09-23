<script>
	export default {
		onLaunch: async function(options) {
			console.log('App Launch')
			// #ifdef H5
			this.startup({
				appOptions: options
			})
			// #endif
			await this.showNewNotice()
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		},
		methods: {
			startup({
				appOptions,
				notInitPages = [], // 不需要初始化的页面，例如只作单页显示，不会返回到其他业务页面的页面
				notEnterPages = [] // 不作为入口页的页面
			}) {
				notInitPages.push('pages/init') // 可以防止init页面onLoad调用两次
				notEnterPages.push('pages/init')
				// 验证集合是否存在页面，不存在则该页面作为入口页，否则入口页为首页
				if (!notInitPages.includes(appOptions.path) && !notEnterPages.includes(appOptions.path)) {
					let path = appOptions.path
					let query = appOptions.query
					let queryString = ''
					for (let key in query) {
						queryString += `${key}=${query[key]}&`
					}
					if (queryString) {
						queryString = `?${queryString.replace(/&$/, '')}`
					}
					let redirectPath = encodeURIComponent('/' + path + queryString)
					let url = `/pages/init?redirect=${redirectPath}`
					uni.reLaunch({
						url
					})
				}
			},
			//是否有新公告
			async showNewNotice() {
				const timer = setInterval(async () => {
					// 某些定时器操作
					let res = await uni.$api.hasNewNotice({
						showLoading: false,
						showFailed: false
					})
					//有新公告
					if (res) {
						uni.showModal({
							title: '有新公告',
							content: '点击确认查看新通知',
							success: function(res) {
								if (res.confirm) {
									// 仅在微信小程序中使用wx调用震动api
									// #ifdef MP-WEIXIN
									wx.vibrateShort({
										type: 'medium'
									})
									// #endif
									uni.navigateTo({
										url: '/pages/index/tabs/my/notice/notice'
									})
								}
							}
						})
					}
				}, 5000);
				// 通过$once来监听定时器，在beforeDestroy钩子可以被清除。
				this.$once('hook:beforeDestroy', () => {
					clearInterval(timer);
				})
			}
		}
	}
</script>

<style lang='scss'>
	/* 引入全局样式 */
	@import '@/common/css/app.css';
</style>