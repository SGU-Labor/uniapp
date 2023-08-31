<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" title="个人信息详情" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1'])]">

			<view class="flex-col flex-auto group_2" :style="{'margin-top': headerHeight + 'px'}">
				<view class="flex-col space-y-36">
					<text class="self-start font_2">Gender</text>
					<view class="flex-row group_3 space-x-46">
						<view class="flex-row space-x-10">
							<view class="shrink-0 section"></view>
							<text class="font_3">Male</text>
						</view>
						<view class="flex-row space-x-10">
							<view class="shrink-0 section"></view>
							<text class="font_3">Female</text>
						</view>
					</view>
				</view>
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">Date of Birth</text>
					<view class="flex-col justify-start items-start text-wrapper"><text class="font_3 text_2">Choose Date</text></view>
				</view>
				
				<view class="flex-col space-y-36">
					<text class="self-start font_2">Gender</text>
					<view class="flex-row group_3 space-x-46">
						<view class="flex-row space-x-10">
							<view class="shrink-0 section"></view>
							<text class="font_3">Male</text>
						</view>
						<view class="flex-row space-x-10">
							<view class="shrink-0 section"></view>
							<text class="font_3">Female</text>
						</view>
					</view>
				</view>
				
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
				userInfo: [],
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
	.group_2 {
		padding: 40rpx 48rpx 900rpx;
		overflow-y: auto;

		.space-y-36 {

			&>view:not(:first-child),
			&>text:not(:first-child),
			&>image:not(:first-child) {
				margin-top: 72rpx;
			}

			.group_3 {
				padding: 0 32rpx;

				.space-x-10 {

					&>view:not(:first-child),
					&>text:not(:first-child),
					&>image:not(:first-child) {
						margin-left: 20rpx;
					}

					.section {
						border-radius: 50%;
						width: 24rpx;
						height: 24rpx;
						border: solid 2rpx #d4d4d4;
					}
				}
			}

			.space-x-46 {

				&>view:not(:first-child),
				&>text:not(:first-child),
				&>image:not(:first-child) {
					margin-left: 92rpx;
				}
			}
		}

		.group_4 {
			margin-top: 72rpx;

			.text-wrapper {
				padding: 36rpx 0;
				background-color: #fafafa;
				border-radius: 20rpx;

				.text_2 {
					margin-left: 32rpx;
					color: #999999;
				}
			}
		}

		.space-y-18 {

			&>view:not(:first-child),
			&>text:not(:first-child),
			&>image:not(:first-child) {
				margin-top: 36rpx;
			}
		}

		.font_2 {
			font-size: 24rpx;
			font-family: Roboto;
			line-height: 18rpx;
			color: #999999;
		}

		.font_3 {
			font-size: 28rpx;
			font-family: Roboto;
			line-height: 21rpx;
			color: #333333;
		}
	}
</style>