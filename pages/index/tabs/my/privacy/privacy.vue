<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" title="隐私政策"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1'])]">
			<view>
				<view class="block">
					<view class="item" :style="{'color': styles.laborTextColor}">
						<h1>我们如何收集和使用您的个人信息</h1>
						<view class="p" >
							1、您的账号密码将会保存到您的设备，韶院劳动课助手（以下简称"小程序"）不会收集和储存您的账号信息。</view>
						<view class="p" >2、对于您的个人信息，小程序只负责请求学校的接口，并显示您的个人资料。
						</view>
					</view>
					<view class="item" :style="{'color': styles.laborTextColor}">
						<h1>您的信息从何而来</h1>
						<view class="p">1、小程序请求的所有数据全由韶关学院“微课程”抓包而来，我们并不具备您的资料所有权。</view>
						<view class="p">2、企业微信登录只调用了企业微信公众开放接口，是否授权本小程序全由您决定。</view>
					</view>
					<view class="item" :style="{'color': styles.laborTextColor}">
						<h1>责任说明</h1>
						<view class="p">1、小程序签到、签退将会在系统中保存对应的信息，但有些老师会手动核对劳动人员名单。</view>
						<view class="p">2、如果您因为使用本小程序签到、签退，而没有得到应得的学分，小程序不负任何责，请您知道您在干什么再使用本小程序。</view>
						<view class="p">3、本小程序只为了小程序开发的实践，以及韶院学子的便利而开发。</view>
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
				this.$data.styles.buttonStyles['background-color'] = app.$getThemeStyle(['labor-button'])[
					'background-color'];
			}
		},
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

		margin: 0 auto;
		margin-top: 300rpx;
		max-width: 600rpx;

		h1 {
			font-size: 35rpx;
			font-weight: 700;
			margin-bottom: 20rpx;
		}

		.item {
			margin: 40rpx 0;

			.p {
				color: rgba(125, 125, 125, 1);
			}
		}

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