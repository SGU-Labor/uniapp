<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" ref="header" title="隐私政策" :em-styles="headerStyles"></em-header>

		<!-- 滑动列表 -->
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': this.$refs.header.height ? this.$refs.header.height + 'px' : '100px'}]" :refresherEnabled="true" :refresherTriggered="isOnRefresh" @onRefresh="onRefresh">
			<view>
				<view class="flex-col page space-y-252">
					<view class="flex-col">
						<view class="group" v-for="(item, index) in privacy" :key="index">
							<text class="font_2" :style="{'color': styles.textColor}">
								{{item.title}}
							</text>
							<text class="font_1">
								{{item.content}}
							</text>
						</view>
					</view>
					<text class="self-center text">联系邮箱：rabig@foxmail.com</text>
				</view>
			</view>
		</em-scroller>
	</em-page>
</template>

<script>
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
				privacy: [],
				isOnRefresh: false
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
				this.$data.styles.textColor = app.$getThemeStyle(['color-1']).color
			}
		},
		async onLoad() {
			await this.getPrivacy()
		},
		methods: {
			async getPrivacy() {
				let privacy = await uni.$api.getPrivacy()
				this.privacy = privacy
			},
			async onRefresh() {
				// 下拉刷新的逻辑代码
				this.isOnRefresh = true
				await this.getPrivacy()
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				this.isOnRefresh = false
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
		padding: 60rpx 97.44rpx 155.13rpx;
		width: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		height: 100%;

		.font_2 {
			font-weight: bold;
			font-size: 33rpx;
			font-family: 微软雅黑;
			line-height: 41.67rpx;
		}

		.font_1 {
			margin-top: 23rpx;
			font-size: 25.64rpx;
			font-family: 微软雅黑;
			line-height: 41.67rpx;
			color: #7d7d7d;
		}

		.group {
			margin-bottom: 100rpx;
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
		&>image:not(:first-child) {}
	}
</style>