<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" title="隐私政策"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': headerHeight + 'px'}]">
			<view class="flex-col page space-y-252">
				<view class="flex-col">
					<view>
						<text class="font_2">
							我们如何收集和使用您的个人信息
						</text>
						<text class="font_1">
							1、您的账号密码将会保存到您的设备，韶院劳动课助手（以下简称"小程序"）不会收集和储存您的账号信息。
							2、对于您的个人信息，小程序只负责请求学校的接口，并显示您的个人资料。
						</text>
					</view>

					<view class="group">
						<text class="font_2">
							您的信息从何而来
						</text>
						<text class="font_1">
							1、小程序请求的所有数据全由韶关学院“微课程”抓包而来，我们并不具备您的资料所有权。
							2、企业微信登录只调用了企业微信公众开放接口，是否授权本小程序全由您决定。
						</text>
					</view>

					<view class="group">
						<text class="font_2">
							责任说明
						</text>
						<text class="font_1">
							1、小程序签到、签退将会在系统中保存对应的信息，但有些老师会手动核对劳动人员名单。
							2、如果您因为使用本小程序签到、签退，而没有得到应得的学分，小程序不负任何责，请您知道您在干什么再使用本小程序。
							3、本小程序只为了学习小程序开发而实践，以及韶院学子的便利而开发。
						</text>
					</view>
				</view>
				<text class="self-center text">联系邮箱：rabig@foxmail.com</text>
			</view>
		</em-scroller>
	</em-page>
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
				styles: {
					frameBackgroundColor: 'rgba(0,0,0,0)',
					laborTextColor: 'rgba(0,0,0,0)',
					buttonStyles: {
						'border-color': 'rgba(0,0,0,0)',
						'background-color': 'rgba(0,0,0,0)',
					}
				},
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
				this.$data.styles.frameBackgroundColor = app.$getThemeStyle(['frame-1']).background;
				this.$data.styles.laborTextColor = app.$getThemeStyle(['color-1']).color;
				this.$data.styles.buttonStyles['border-color'] = app.$getThemeStyle(['labor-button'])['border-color'];
				this.$data.styles.buttonStyles['background-color'] = app.$getThemeStyle(['labor-button'])['background-color'];
			}
		},
	}
</script>

<style lang="scss">
	/* 引入全局样式 */
	@import '@/common/css/app.css';

	view,
	label,
	swiper-item,
	scroll-view {
		display: flex;
		flex-direction: column;
		flex-shrink: 0;
		flex-grow: 0;
		flex-basis: auto;
		align-items: stretch;
		align-content: flex-start;
	}

	view,
	image,
	input,
	scroll-view,
	swiper,
	swiper-item,
	text,
	textarea,
	video {
		position: relative;
		border: 0px solid #000000;
		box-sizing: border-box;
	}

	swiper-item {
		position: absolute;
	}

	button {
		margin: 0;
	}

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

	//code-fun
	.page {
		margin-top: 60rpx;
		padding: 0 97.44rpx 155.13rpx;
		background-color: #f9f9f9;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		height: 100%;

		.font_2 {
			font-weight: bold;
			font-size: 33rpx;
			font-family: 微软雅黑;
			line-height: 41.67rpx;
			color: #000000;
		}

		.font_1 {
			margin-top: 23rpx;
			font-size: 25.64rpx;
			font-family: 微软雅黑;
			line-height: 41.67rpx;
			color: #7d7d7d;
		}

		.group {
			margin-top: 100rpx;
		}

		.text {
			color: #b1b1b1;
			font-size: 24.04rpx;
			font-family: 微软雅黑;
			line-height: 25.64rpx;
		}
	}

	.space-y-252 {

		&>view:not(:first-child),
		&>text:not(:first-child),
		&>image:not(:first-child) {
			margin-top: 161.54rpx;
		}
	}
</style>