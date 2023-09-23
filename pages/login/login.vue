<template>
	<view class="flex-col page" :style="{'padding-top': headerPaddingTop + 20 + 'px'}">
		<view class="flex-col justify-start group_2">
			<view class="flex-col justify-start">
				<view class="flex-col relative group_4">
					<image class="self-start image_4" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/self-start image_4.png" />
					<view class="flex-col justify-start items-end self-end image-wrapper_2">
						<image class="image_8" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image_8.png" />
					</view>
					<view class="self-start section"></view>
					<view class="self-end section_2"></view>
					<image class="image_7 pos_3" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image_7 pos_3.png" />
					<view class="flex-col justify-start items-start image-wrapper pos">
						<image class="image_5" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image_5.png" />
					</view>
					<image class="image_6 pos_2" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image_6 pos_2.png" />
				</view>
			</view>
		</view>
		<text class="self-start font_1 text">你好 ~</text>
		<text class="font_1 text_3">欢迎使用韶关学院劳动课签到助手</text>
		<!-- 账号框 -->
		<form @submit="login" :model="userForm">
			<view class="flex-row items-center section_4">
				<image class="shrink-0 image_9" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/shrink-0 image_9 1.png" />
				<input class="font_2 text_1" v-model="userForm.username" placeholder="请输入学号">
			</view>
			<!-- 密码框 -->
			<view class="flex-row items-center section_4">
				<image class="shrink-0 image_9" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/shrink-0 image_9 2.png" />
				<input :password="isShowPwd" class="font_2 text_1" v-model="userForm.password" placeholder="请输入统一密码">
				<image class="shrink-0 image_10" @click="showPwt()" :src="isShowPwd ? 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/shrink-0 image_10 1.png' : 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/shrink-0 image_10 2.png'" />
			</view>
			<view class="flex-row self-start group_6 space-x-16">
				<view class="remPwt" @click="remPwt()">
					<image class="shrink-0 image_11" :src="isRemPwd ? 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/shrink-0 image_11 1.png' : 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/shrink-0 image_11 2.png'" />
					<text :style="{'color': isRemPwd ? '#2ac07c' : '#c4c4c4'}" class="text_4">记住密码</text>
				</view>
				<view class="forgotPwt" @click="forgotPwt()">
					<text :style="{'color': '#2ac07c'}" class="text_4">忘记密码</text>
				</view>
			</view>
			<button ref="66666" form-type="submit" class="flex-col justify-start items-center text-wrapper"><text class="text_5">登录</text></button>
		</form>
		<text class="text">—— 第三方登录 ——</text>
		<image class="image" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image.png" @click="qrLogin()" />
		<!-- 忘记密码弹窗 -->
		<uni-popup ref="forgotPopup" :safeArea="false">
			<view class="popup">
				<text class="title">忘记密码</text>
				<br />
				<text class="forgotText">
					由于韶关学院没有开放“密码重置”接口
					因此无法进行密码找回，根据测试
					“微课程”的密码是在某个时间段从“统一身份认证平台”批量导入的
					您可以尝试使用“统一身份认证平台”中使用过的密码
				</text>
			</view>
		</uni-popup>
		<!-- 微信登录弹窗 -->
		<uni-popup ref="qrPopup" :safeArea="false" @maskClick="closePopup()">
			<view class="popup">
				<text class="title">企业微信登录“微课程”</text>
				<br />
				<view class="tips">
					<image class="icon" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image.png"></image>
					<text style="margin-left: 10rpx;">企业微信扫码登录</text>
				</view>
				<image show-menu-by-longpress class="qrcode" :src="'https://login.work.weixin.qq.com/wwlogin/sso/qrcode?key=' + qrCodeKey"></image>
				<text class="tip">请长按保存，使用企业微信扫描二维码登录</text>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import {
		mapState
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
				// 计算头部导航栏高度
				headerPaddingTop: (() => {
					//默认高度
					let headerPaddingTop = 16
					// #ifdef APP-PLUS
					headerPaddingTop = uni.getSystemInfoSync().statusBarHeight ? uni.getSystemInfoSync()
						.statusBarHeight + 4 : headerPaddingTop
					// #endif
					// #ifdef MP-WEIXIN
					headerPaddingTop = uni.getMenuButtonBoundingClientRect().top
					// #endif
					return headerPaddingTop
				})(),
				//登录表单
				userForm: {
					username: "",
					password: ""
				},
				//显示密码与否
				isShowPwd: true,
				//记住密码与否
				isRemPwd: true,
				//二维码key
				qrCodeKey: "",
			}
		},
		methods: {
			showPwt() {
				//显示密码
				this.isShowPwd = !this.isShowPwd;
			},
			//记住密码
			remPwt() {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				this.isRemPwd = !this.isRemPwd;
			},
			//忘记密码
			forgotPwt() {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				//弹出框
				this.$refs.forgotPopup.open('bottom')
			},
			//账号密码登录验证
			async login() {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				if (this.userForm.username == "" || this.userForm.password == "") {
					uni.showModal({
						content: "请输入用户名或密码",
						showCancel: false
					});
				} else {

					let res = await uni.$api.passwordLogin(this.userForm)

					if (res.code != 1) {
						uni.showModal({
							content: "用户名或密码错误",
							showCancel: false
						})
						//重置密码框
						this.userForm.password = this.$options.data().userForm.password
					} else {
						//记住账号密码
						if (this.isRemPwd) {
							uni.setStorageSync("accountInfo", [this.userForm.username, this.userForm.password])
						}
						//跳转页面
						uni.redirectTo({
							url: '/pages/index/index'
						})
					}
				}

			},
			//二维码登录验证
			async qrLogin() {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				//请求二维码key
				this.qrCodeKey = await uni.$api.getQrloginKey()
				//弹出登录框
				this.$refs.qrPopup.open('bottom')
				//不断监控二维码状态
				while (true) {
					let res = await uni.$api.getQrCodeStatus({
						"key": this.qrCodeKey,
						"showLoading": false,
						"showFailed": false
					})
					let status = res.data.status
					//登录超时 || 拒绝登录
					if (this.qrCodeKey == "") {
						//没有key的时候不进行监控
						break;
					} else if (status == "QRCODE_SCAN_ERR" || status == "QRCODE_SCAN_FAIL") {
						//刷新二维码
						this.qrCodeKey = await uni.$api.getQrloginKey()
					} else if (status == "QRCODE_SCAN_SUCC") {
						//登录成功
						let code = res.data.auth_code
						let isLogin = await uni.$api.qrCodeLogin({
							"code": code
						})
						//登录成功
						if (isLogin) {
							//跳转页面
							uni.redirectTo({
								url: '/pages/index/index'
							})
						} else {
							uni.showModal({
								title: '登录失败',
								content: '请重新扫码~~',
								showCancel: false
							});
							//刷新二维码
							this.qrCodeKey = await uni.$api.getQrloginKey()
						}
						break;
					}
					//睡眠1秒
					await app.$threadSleep(1000)
				}
			},
			//点击遮罩层关闭popup触发
			closePopup() {
				//移除二维码key
				this.qrCodeKey = ""
			}
		}
	}
</script>

<style lang="scss">
	/deep/ .uni-popup__wrapper {
		background-color: #fff !important;
		border-radius: 20rpx !important;
	}

	.popup {
		display: flex;
		flex-direction: column;
		align-items: center;


		.title {
			display: inline-block;
			width: 100%;
			font-weight: 700;
			font-size: 35rpx;
			padding: 35rpx;
			border-bottom: 1px solid #eef2ef;
		}

		.tips {
			display: flex;
			justify-content: center;
			height: 150rpx;
			align-items: center;
		}

		.qrcode {
			width: 300rpx;
			height: 300rpx;
			border-radius: 10rpx;
		}

		.tip {
			color: #8d8d9b;
			margin-top: 60rpx;
			margin-bottom: 90rpx;
		}
	}

	.icon {
		width: 40rpx;
		height: 40rpx;
	}

	.forgotText {
		padding-top: 30rpx;
		padding-bottom: 50rpx;
		padding-left: 60rpx;
		padding-right: 60rpx;
		line-height: 1.75;
		color: #8D8D9B;
	}

	.page {
		padding: 0px 48rpx;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		height: 100%;


		.group_2 {
			margin: 0 32rpx;

			.group_4 {
				padding: 112rpx 40rpx 0 76rpx;

				.image_4 {
					width: 138rpx;
					height: 50rpx;
				}

				.image-wrapper_2 {
					margin-top: 40rpx;
					padding: 44rpx 0 38rpx;
					background-image: url('https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image-wrapper_2.png');
					background-size: 100% 100%;
					background-repeat: no-repeat;
					width: 160rpx;

					.image_8 {
						margin-left: 70rpx;
						margin-right: 24rpx;
						width: 66rpx;
						height: 105rpx;
					}
				}

				.section {
					margin-top: 44rpx;
					background-color: #eef2ef;
					filter: blur(5rpx);
					border-radius: 50%;
					width: 121rpx;
					height: 36rpx;
				}

				.section_2 {
					margin-right: 66rpx;
					margin-top: 19rpx;
					background-color: #eef2ef;
					filter: blur(5rpx);
					border-radius: 50%;
					width: 234rpx;
					height: 60rpx;
				}

				.image_7 {
					width: 100rpx;
					height: 117rpx;
				}

				.pos_3 {
					position: absolute;
					right: 119.5rpx;
					bottom: 210.5rpx;
				}

				.image-wrapper {
					padding: 154rpx 0 354rpx;
					background-image: url('https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/login/image-wrapper.png');
					background-size: 100% 100%;
					background-repeat: no-repeat;
					width: 457rpx;

					.image_5 {
						margin-left: 154rpx;
						opacity: 0.8;
						width: 70rpx;
						height: 76rpx;
					}
				}

				.pos {
					position: absolute;
					right: 6.5rpx;
					top: 50%;
					transform: translateY(-50%);
				}

				.image_6 {
					width: 153rpx;
					height: 276rpx;
				}

				.pos_2 {
					position: absolute;
					left: 73.5rpx;
					bottom: 84rpx;
				}
			}
		}

		.font_1 {
			font-size: 38rpx;
			font-family: 微软雅黑;
			line-height: 35rpx;
			color: #000000;
		}

		.text {
			margin-left: 20rpx;
		}

		.text_3 {
			margin-left: 20rpx;
			margin-top: 26rpx;
			line-height: 35.5rpx;
		}

		.section_4 {
			margin-top: 63rpx;
			padding: 24rpx 38rpx;
			//上右下左
			background-color: #ffffff;
			border-radius: 52.5rpx;
			box-shadow: 0px 0px 28rpx 7rpx #c1d9ce42;

			.text_1 {
				margin-left: 20rpx;
				height: 100%;
				width: 100%
			}

			.image_10 {
				scroll-margin-right: 0;
				width: 40rpx;
				height: 25rpx;
			}
		}

		.image_9 {
			width: 39rpx;
			height: 39rpx;
		}

		.font_2 {
			font-size: 30rpx;
			font-family: SourceHanSansCN;
			line-height: 28rpx;
			color: #989898;
		}

		.group_6 {
			margin-top: 45rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;

			.remPwt {
				margin-left: 20rpx;
				display: flex;
				/* 使子元素在竖直方向上居中 */
				align-items: center;
				/* 使子元素在水平方向上居中 */
				justify-content: center;

				.image_11 {
					border-radius: 50%;
					width: 26rpx;
					height: 26rpx;
				}

				.text_4 {
					margin-left: 20rpx;
					font-size: 26rpx;
					font-family: SourceHanSansCN;
					line-height: 24rpx;
				}
			}

			.forgotPwt {
				margin-right: 20rpx;
				display: flex;
				/* 使子元素在竖直方向上居中 */
				align-items: center;
				/* 使子元素在水平方向上居中 */
				justify-content: center;

				.text_4 {
					font-size: 26rpx;
					font-family: SourceHanSansCN;
					line-height: 24rpx;
				}
			}
		}

		.space-x-16 {

			&>view:not(:first-child),
			&>text:not(:first-child),
			&>image:not(:first-child) {
				margin-left: 16rpx;
			}
		}

		.text-wrapper {
			margin-top: 60rpx;
			padding: 32rpx 0 24rpx;
			background-color: #45af9b;
			border-radius: 52.5rpx;

			.text_5 {
				color: #ffffff;
				font-size: 34rpx;
				font-family: SourceHanSansCN;
				line-height: 31.5rpx;
			}
		}
	}

	.text {
		margin-top: 50rpx;
		display: flex;
		justify-content: center;
		color: #8d8d9b;
		font-size: 28rpx;
		font-family: HarmonyOSSansSC;
		line-height: 26rpx;
	}

	.image {
		margin-top: 30rpx;
		display: block;
		margin-left: auto;
		margin-right: auto;
		width: 96rpx;
		height: 96rpx;
	}
</style>