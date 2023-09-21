<template>
	<em-page class="tab-my" :em-styles="pageStyles">
		<em-header class="header" title="个人中心" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': headerHeight + 'px'}]">
			<view class="flex-col page">
				<!-- 卡片 -->
				<view class="flex-col section">
					<view class="flex-row relative group_4">
						<text class="font_2 pos_2">{{userInfo.school}}</text>
						<text class="font_3 text_3 pos_3">{{userInfo.studentID}}</text>
						<text class="text_4 pos_4">{{userInfo.name}}</text>
						<text class="font_2 pos_5">BIRTH DATE</text>
						<text class="font_2 pos_7">{{userInfo.dateBirth.slice(4,6)}} / {{userInfo.dateBirth.slice(6,8)}}</text>
						<text class="font_2 pos_1">{{userInfo.trainingLevel}}</text>
					</view>
					<image class="self-end image_6" :src="userInfo.gender == '男' ? 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/self-end image_6 1.png' : 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/self-end image_6 2.png'" />
				</view>
				<!-- 标题和四个跳转框 -->
				<view class="flex-col group_3">
					<text class="self-start text_5" :style="{'color': styles.textColor}">Available Service</text>
					<view class="flex-col">
						<!-- 四个跳转框 -->
						<view class="flex-col justify-start items-start group_7" @click="navigateTo('/pages/index/tabs/my/info/info')">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/shrink-0 image_10 1.png" />
								<text class="font_1 text_7" :style="{'color': styles.textColor}">个人信息</text>
							</view>
						</view>
						
						<view class="flex-col justify-start items-start group_7" @click="navigateTo('/pages/index/tabs/my/notice/notice')">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/shrink-0 image_10 2.png" />
								<text class="font_1 text_7" :style="{'color': styles.textColor}">通知说明</text>
							</view>
						</view>

						<view class="flex-col justify-start items-start group_7" @click="navigateTo('/pages/index/tabs/my/privacy/privacy')">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/shrink-0 image_10 3.png" />
								<text class="font_1 text_7" :style="{'color': styles.textColor}">隐私政策</text>
							</view>
						</view>

						<view class="flex-col justify-start items-start group_7" @click="navigateTo('/pages/index/tabs/my/about/about')">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/shrink-0 image_10 4.png" />
								<text class="font_1 text_7" :style="{'color': styles.textColor}">关于我们</text>
							</view>
						</view>
					</view>
				</view>
				<!-- 按钮 -->
				<view @click="exit()" class="flex-col justify-start items-center button text-wrapper">
					<text class="font_3 text_10">退出登录</text>
				</view>
			</view>
		</em-scroller>
	</em-page>
</template>

<script>
	import mixin from '../../mixins/tab'
	import {
		mapState,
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
		mixins: [mixin],
		data() {
			return {
				userInfo: [],
				styles: {
					textColor: 'rgba(0,0,0,0)',
				}
			}
		},
		computed: {
			...mapState([
				'headerHeight'
			]),
			pageStyles() {
				return {
					wrap: app.$getThemeStyle(['bg-color--1'])
				}
			},
			headerStyles() {
				return {
					wrap: app.$getThemeStyle(['bg-color-1', 'shadow-1']),
					title: app.$getThemeStyle(['color-1'])
				}
			},
			//监听主题变化，改写data值
			changeStyles() {
				this.$data.styles.textColor = app.$getThemeStyle(['color-1']).color;
			}
		},
		created() {
			this.$em = app.$em
		},
		methods: {
			async load() {
				let res = await uni.$api.getUserInfo()
				this.userInfo = res
			},
			show() {
				console.log('my on show')
			},
			hide() {
				console.log('my on hide')
			},
			exit() {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				uni.showModal({
					title: '提示',
					content: '是否退出登录',
					success: function(res) {
						//点击了确认按钮
						if (res.confirm) {
							//清除数据
							uni.$api.exitLogin()
							//跳转登录页面
							uni.reLaunch({
								url: '/pages/login/login',
								success: function(res) {
									uni.clearStorageSync();
									uni.showModal({
										content: "退出登录成功",
										showCancel: false,
									})
								}
							})
						}
					}
				})
			},
			navigateTo(pagePath) {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				uni.navigateTo({
					url: pagePath
				});
			}
		}

	}
</script>

<style lang="scss">
	/* 引入全局样式 */
	@import '@/common/css/app.css';

	.header {
		position: absolute;
		top: 0;
		right: 0;
		left: 0;
		z-index: 101;
	}

	.scroller {
		position: absolute !important;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
	}

	.page {
		padding: 36rpx 64rpx 100rpx;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;

		.section {
			padding-top: 40rpx;
			background-image: url('https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/section.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
			height: 390rpx;

			.group_4 {
				padding: 0 48rpx;
				height: 294rpx;

				.font_2 {
					font-size: 22rpx;
					font-family: SourceHanSansCN;
					line-height: 17rpx;
					color: #ffffff;
				}

				.pos_2 {
					position: absolute;
					left: 50rpx;
					top: 0;
				}

				.text_3 {
					font-weight: 300;
					line-height: 24rpx;
				}

				.pos_3 {
					position: absolute;
					left: 48rpx;
					top: 40rpx;
				}

				.text_4 {
					color: #ffffff;
					font-size: 46rpx;
					font-family: SourceHanSansCN;
					font-weight: 700;
					line-height: 35rpx;
				}

				.pos_4 {
					position: absolute;
					left: 50rpx;
					bottom: 119rpx;
				}

				.pos_5 {
					position: absolute;
					left: 50rpx;
					bottom: 52rpx;
				}

				.pos_7 {
					position: absolute;
					left: 50rpx;
					bottom: 10rpx;
				}

				.pos_1 {
					position: absolute;
					right: 191rpx;
					bottom: 52rpx;
				}
			}

			.image_6 {
				margin: 24rpx 34rpx -22rpx 0;
				width: 52rpx;
				height: 52rpx;
			}
		}

		.group_3 {
			margin-top: 90rpx;

			.text_5 {
				margin-left: 15rpx;
				margin-bottom: 20rpx;
				font-weight: bold;
				color: #3a2c3c;
				font-size: 32rpx;
				font-family: SourceHanSansCN;
				line-height: 33rpx;
			}
		}

		.button {
			margin-top: 92rpx;

			.text_10 {
				font-size: 34rpx;
				font-weight: 700;
				line-height: 26rpx;
			}
		}

		.text-wrapper {
			padding: 32rpx 0 32rpx;
			background-color: #ff8e22;
			border-radius: 16rpx;
		}

		.font_3 {
			font-size: 32rpx;
			font-family: SourceHanSansCN;
			color: #ffffff;
		}
	}

	//四个跳转框
	.group_7 {
		padding: 40rpx 0;
		border-bottom: solid 1rpx #dbdbde;

		.group_11 {
			margin-left: 16rpx;

			.image_10 {
				width: 40rpx;
				height: 40rpx;
			}

			.font_1 {
				font-size: 28rpx;
				font-family: SourceHanSansCN;
				line-height: 23rpx;
				color: #3a2c3c;
			}

			.text_7 {
				margin: auto;
			}
		}

		.space-x-32 {

			&>view:not(:first-child),
			&>text:not(:first-child),
			&>image:not(:first-child) {
				margin-left: 64rpx;
			}
		}
	}
</style>