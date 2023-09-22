<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" ref="header" title="通知说明" :em-styles="headerStyles"></em-header>

		<!-- 滑动列表 -->
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': this.$refs.header.height ? this.$refs.header.height + 'px' : '100px'}]" :refresherEnabled="true" :refresherTriggered="isOnRefresh" @onRefresh="onRefresh">
			<view>
				<view class="flex-col justify-start items-center page">
					<view class="flex-col list space-y-91">
						<!-- 公告 -->
						<view class="flex-col list-item" :style="{'background-color': styles.frameBackgroundColor}">
							<view class="flex-row items-center group space-x-42">
								<image class="image" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/notice/image.png" />
								<text class="font_1 text" :style="{'color': styles.textColor}">公告</text>
							</view>
							<view class="flex-col list_2 space-y-68">
								<view class="flex-col list-item_2" v-for="(item, index) in adminNotice" :key="index">
									<text class="self-start font_2 text_2" :style="{'color': styles.textColor}">{{item.title}}</text>
									<text class="font_3 text_3" :style="{'color': styles.textColor}">
										{{item.content}}
									</text>
								</view>
							</view>
						</view>

						<!-- 更新详情 -->
						<view class="flex-col list-item" :style="{'background-color': styles.frameBackgroundColor}">
							<view class="flex-row items-center group space-x-42">
								<image class="image" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/my/notice/image.png" />
								<text class="font_1 text" :style="{'color': styles.textColor}">更新详情</text>
							</view>
							<view class="flex-col list_2 space-y-68">
								<view class="flex-col list-item_2" v-for="(item, index) in updateNotice" :key="index">
									<text class="self-start font_2 text_2" :style="{'color': styles.textColor}">{{item.title}}</text>
									<text class="font_3 text_3" :style="{'color': styles.textColor}">
										{{item.content}}
									</text>
								</view>
							</view>
						</view>
					</view>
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
					textColor: 'rgba(0,0,0,0)',
					frameBackgroundColor: 'rgba(0,0,0,0)'
				},
				adminNotice: [],
				updateNotice: [],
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
				this.$data.styles.frameBackgroundColor = app.$getThemeStyle(['frame-1']).background;
				this.$data.styles.textColor = app.$getThemeStyle(['color-1']).color
			}
		},
		async onLoad() {
			await this.getNotice()
			console.log(this.$refs.header.height)
		},
		methods: {
			async getNotice() {
				let notice = await uni.$api.getNotice()
				this.adminNotice = notice.adminNotice
				this.updateNotice = notice.updateNotice
			},
			async onRefresh() {
				// 下拉刷新的逻辑代码
				this.isOnRefresh = true
				await this.getNotice()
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
		padding: 55rpx 0 100rpx;
		width: 100%;
		overflow-y: auto;
		overflow-x: auto;
		height: 100%;

		.list {
			width: 90%;

			.list-item {
				padding: 0 25.62rpx;
				border-radius: 18.15rpx;
				box-shadow: 1.49rpx 1.49rpx 0 #00000040;

				.group {
					padding: 32.73rpx 7.12rpx 17.08rpx;
					border-bottom: solid 0.91rpx #d8d8d8b3;

					.image {
						width: 36.29rpx;
						height: 36.29rpx;
					}

					.font_1 {
						font-size: 30.95rpx;
						font-family: 微软雅黑;
						line-height: 29.89rpx;
						color: #222831;
					}

					.text {
						margin-right: 428.37rpx;
					}
				}

				.space-x-42 {

					&>view:not(:first-child),
					&>text:not(:first-child),
					&>image:not(:first-child) {
						margin-left: 29.89rpx;
					}
				}

				.list_2 {
					padding: 37rpx 12.81rpx 52.66rpx;

					.list-item_2 {
						padding: 17.08rpx 14.23rpx 25.62rpx;
						border-radius: 7.47rpx;
						box-shadow: 0px 2.72rpx 13.55rpx #bccae099;

						.font_2 {
							font-size: 20rpx;
							letter-spacing: 1.5rpx;
							font-weight: bold;
							color: #000000cc;
						}

						.text_2 {
							text-transform: uppercase;
						}

						.font_3 {
							font-size: 25rpx;
							font-family: 微软雅黑;
							font-weight: 300;
							color: #4e535a;
						}

						.text_3 {
							margin: 14.23rpx 14.23rpx 0 9.96rpx;
							text-shadow: 0px 1.49rpx 3.02rpx #00000040;
						}
					}
				}

				.space-y-68 {

					&>view:not(:first-child),
					&>text:not(:first-child),
					&>image:not(:first-child) {
						margin-top: 48.39rpx;
					}
				}
			}
		}

		.space-y-91 {

			&>view:not(:first-child),
			&>text:not(:first-child),
			&>image:not(:first-child) {
				margin-top: 64.75rpx;
			}
		}
	}
</style>