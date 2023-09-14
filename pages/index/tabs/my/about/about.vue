<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" title="关于我们" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': headerHeight + 'px'}]">
			<view class="flex-col page">
				<image class="self-center image" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/logo/logo.png" />
				<view class="flex-col items-center group space-y-50">
					<text class="text" :style="{'color': styles.textColor}">韶院劳动课助手</text>
					<text class="font_1 text_2" :style="{'color': styles.textColor}">Version 1.0.0</text>
				</view>
				<view class="self-center group_2">
					<text class="font_2 text_3" :style="{'color': styles.textColor}">
						功能说明
					</text>
					<text class="font_3">
						韶院劳动课助手
						主要为了方便韶院学子
						可以便捷的进行劳动课签到、签退
						而无需抵达指定的劳动课地点
						也无需扫描劳动课二维码
					</text>
				</view>
				<view class="self-center group_2">
					<text class="font_2 text_3" :style="{'color': styles.textColor}">
						主体开发人员
					</text>
					<text class="font_3">
						IDeLoveYou
						🐾H✨
						Kitori
					</text>
					<text class="font_2 text_3" :style="{'color': styles.textColor, 'margin-top': '30rpx'}">
						技术咨询
					</text>
					<text class="font_3">
						explaincloud
						Jt
					</text>
				</view>
				<text class="self-center text_5">联系邮箱：rabig@foxmail.com</text>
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
					textColor: 'rgba(0,0,0,0)'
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
			changeStyles() {
				this.$data.styles.textColor = app.$getThemeStyle(['color-1']).color
			}
		}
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
		padding: 60rpx 0 156.41rpx;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		height: 100%;

		.image {
			width: 121.79rpx;
			height: 121.79rpx;
		}

		.group {
			margin-top: 66.67rpx;

			.text {
				font-size: 40.06rpx;
				font-family: 微软雅黑;
				font-weight: 700;
				line-height: 39.74rpx;
			}

			.text_2 {
				line-height: 23.08rpx;
			}
		}

		.space-y-50 {

			&>view:not(:first-child),
			&>text:not(:first-child),
			&>image:not(:first-child) {
				margin-top: 32.05rpx;
			}
		}

		.group_2 {
			margin-top: 111.54rpx;
			text-align: center;

			.text_3 {
				line-height: 41.67rpx;
			}

			.font_3 {
				margin-top: 23rpx;
				font-size: 25.64rpx;
				font-family: 微软雅黑;
				line-height: 41.67rpx;
				color: #7d7d7d;
			}
		}

		.font_1 {
			font-size: 28.85rpx;
			font-family: 微软雅黑;
		}

		.font_2 {
			font-weight: bold;
			font-size: 28.85rpx;
			font-family: 微软雅黑;
		}

		.text_5 {
			margin-top: 106.41rpx;
			color: #b1b1b1;
			font-size: 24.04rpx;
			font-family: 微软雅黑;
			line-height: 25.96rpx;
		}
	}
</style>