<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" title="关于我们"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': headerHeight + 'px'}]">
			<view>
				<!-- 写在这里 -->
				<view class="block">
					<image src="../../../../../static/logo.png" class="icon" mode=""></image>
					<text class="title" :style="{'color': styles.laborTextColor}">韶院劳动课助手</text>
					<text class="version">Version 1.0.0</text>
					<view class="item">
						<view class="title" :style="{'color': styles.laborTextColor}">功能说明</view>
						<view class="content">
							<view>韶院劳动课助手</view>
							<view>主要为了韶院学子</view>
							<view>可以便捷的进行劳动课</view>
							<view>签到、签退</view>
							<view>而无需到指定的劳动课地点</view>
							<view>也无需劳动课二维码</view>
						</view>
					</view>
					<view class="item">
						<view class="title" :style="{'color': styles.laborTextColor}">开发人员</view>
						<view class="content">
							<view> IDeLoveYou </view>
							<view> 🐾H✨</view>
							<view> Kitori</view>
						</view>
					</view>
				</view>
				<view class="concat" :style="{'color': styles.laborTextColor}">联系邮箱：rabig@foxmail.com</view>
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
			changeStyles() {
				this.$data.styles.frameBackgroundColor = app.$getThemeStyle(['frame-1']).background;
				this.$data.styles.laborTextColor = app.$getThemeStyle(['color-1']).color;
				this.$data.styles.buttonStyles['border-color'] = app.$getThemeStyle(['labor-button'])['border-color'];
				this.$data.styles.buttonStyles['background-color'] = app.$getThemeStyle(['labor-button'])['background-color'];
			}
		}
	}
</script>

<style lang="scss">
	.concat {
		position: fixed;
		bottom: 150rpx;
		width: 100%;
		text-align: center;
		color: rgb(177, 177, 177);
	}

	.block {
		display: flex;
		align-items: center;
		margin: 0 auto;
		margin-top: 300rpx;
		max-width: 600rpx;

		.title {
			margin-top: 40rpx;
			font-size: 45rpx;
			font-weight: 700;
		}
		.version{
			margin-top: 20rpx;
			font-size: 35rpx
		}
		.item{
			.title{
				margin: 40rpx;
				color: #000000;
				font-size: 30rpx;
				text-align: center;
			}
			.content{
					color: rgba(125, 125, 125, 1);
				text-align: center;
			}
		}
	}

	.icon {
		width: 150rpx;
		height: 150rpx;
	}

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
</style>