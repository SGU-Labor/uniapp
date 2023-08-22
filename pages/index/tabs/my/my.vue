<template>
	<em-page class="tab-my" :em-styles="pageStyles">
		<em-header ref="myElement" class="header" title="个人中心" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1'])]">
			<view class="flex-col page" :style="{'margin-top': headerHeight + 'px'}">
				<!-- 卡片 -->
				<view class="flex-col section">
					<view class="flex-row relative group_4">
						<text class="font_2 pos_2">{{userlist.school}}</text>
						<text class="font_3 text_3 pos_3">{{userlist.studentID}}</text>
						<text class="text_4 pos_4">{{userlist.name}}</text>
						<text class="font_2 pos_5">BIRTH DATE</text>
						<text class="font_2 pos_7">{{userlist.dateBirth.slice(4,6)}} / {{userlist.dateBirth.slice(6,8)}}</text>
						<text class="font_2 pos_1">{{userlist.trainingLevel}}</text>
					</view>
					<image class="self-end image_6" src="https://codefun-proj-user-res-1256085488.cos.ap-guangzhou.myqcloud.com/64ddc8e15a7e3f0310a8630e/64ddc91295f17d0011c57db7/2d74ce3903b44c61c60b5e5a945f84fa.png" />
				</view>
				<!-- 标题和四个跳转框 -->
				<view class="flex-col group_3">
					<text class="self-start text_5">Available Service</text>
					<view class="flex-col">
						<!-- 四个跳转框 -->
						<view class="flex-col justify-start items-start group_7">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://codefun-proj-user-res-1256085488.cos.ap-guangzhou.myqcloud.com/64ddc8e15a7e3f0310a8630e/64ddc91295f17d0011c57db7/16922940936410212024.png" />
								<text class="font_1 text_7">个人信息详情</text>
								<text style="color: #a0ceff">></text>
							</view>
						</view>

						<view class="flex-col justify-start items-start group_7">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://codefun-proj-user-res-1256085488.cos.ap-guangzhou.myqcloud.com/64ddc8e15a7e3f0310a8630e/64ddc91295f17d0011c57db7/16922940936410212024.png" />
								<text class="font_1 text_7">学分详情</text>
								<text style="color: #a0ceff">></text>
							</view>
						</view>

						<view class="flex-col justify-start items-start group_7">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://codefun-proj-user-res-1256085488.cos.ap-guangzhou.myqcloud.com/64ddc8e15a7e3f0310a8630e/64ddc91295f17d0011c57db7/16922940936410212024.png" />
								<text class="font_1 text_7">隐私政策</text>
								<text style="color: #a0ceff">></text>
							</view>
						</view>

						<view class="flex-col justify-start items-start group_7">
							<view class="flex-row items-center group_11 space-x-32">
								<image class="shrink-0 image_10" src="https://codefun-proj-user-res-1256085488.cos.ap-guangzhou.myqcloud.com/64ddc8e15a7e3f0310a8630e/64ddc91295f17d0011c57db7/16922940936410212024.png" />
								<text class="font_1 text_7">关于我们</text>
								<text style="color: #a0ceff">></text>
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
				userlist: []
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
			}
		},
		created() {
			this.$em = app.$em
		},
		methods: {
			...mapMutations(["saveName"]),
			async load() {
				const {
					data: res
				} = await uni.$api.getUserInfo()
				this.userlist = res.data[0]
			},
			show() {
				console.log('my on show')
			},
			hide() {
				console.log('my on hide')
			},
			exit(){
				uni.showModal({
					title: '提示',
					content: '是否退出登录',
					success: function (res) {
						if (res.confirm) {
							uni.removeStorageSync('token')
							uni.removeStorageSync('accountInfo')
							//跳转登录页面
							uni.reLaunch({
								url: '/pages/login/login',
								success: function(res) {
									uni.showModal({
										content: "退出登录成功",
										showCancel: false,
									})
								}
							})
						}
					}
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
		padding: 36rpx 64rpx 252rpx;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		height: 100%;

		.section {
			padding-top: 40rpx;
			background-image: url('https://codefun-proj-user-res-1256085488.cos.ap-guangzhou.myqcloud.com/64ddc8e15a7e3f0310a8630e/64ddc91295f17d0011c57db7/16922943483302560214.png');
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
				width: 70rpx;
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