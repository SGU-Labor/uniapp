<template>
	<em-page :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" ref="header" title="个人信息" :em-styles="headerStyles"></em-header>
		
		<!-- 滑动列表 -->
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': this.$refs.header.height ? this.$refs.header.height + 'px' : '100px'}]">
			<view class="flex-col flex-auto group_2">
				<!-- 姓名 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">姓名</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.name == "" ? "未录入" : userInfo.name}}</text></view>
				</view>

				<!-- 性别 -->
				<view class="flex-col space-y-36 space-y-18">
					<text class="self-start font_2">性别</text>
					<view class="flex-row group_3 space-x-46">
						<view class="flex-row space-x-10">
							<view class="shrink-0 section" :style="{'border': userInfo.gender == '男' ? '6rpx solid #d4d4d4' : '2rpx solid #d4d4d4'}"></view>
							<text class="font_3">男</text>
						</view>
						<view class="flex-row space-x-10">
							<view class="shrink-0 section" :style="{'border': userInfo.gender == '女' ? '6rpx solid #d4d4d4' : '2rpx solid #d4d4d4'}"></view>
							<text class="font_3">女</text>
						</view>
					</view>
				</view>

				<!-- 生日 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">生日</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.dateBirth  == "" ? "未录入" : userInfo.dateBirth}}</text></view>
				</view>

				<!-- 学号 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">学号</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.studentID == "" ? "未录入" : userInfo.studentID}}</text></view>
				</view>

				<!-- 手机号 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">手机号</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.dh == "" ? "未录入" : userInfo.dh}}</text></view>
				</view>

				<!-- 身份证 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">身份证</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.idno == "" ? "未录入" : userInfo.idno}}</text></view>
				</view>

				<!-- 所在年级 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">所在年级</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.inGrade == "" ? "未录入" : userInfo.inGrade}}</text></view>
				</view>

				<!-- 学院 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">学院</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.academy == "" ? "未录入" : userInfo.academy}}</text></view>
				</view>

				<!-- 班级 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">班级</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.className == "" ? "未录入" : userInfo.className}}</text></view>
				</view>

				<!-- 学历 -->
				<view class="flex-col group_4 space-y-18">
					<text class="self-start font_2">学历</text>
					<view class="flex-col justify-start items-start text-wrapper" :style="{'background-color': styles.textFrameBackgroundColor}"><text class="font_3 text_2">{{userInfo.trainingLevel == "" ? "未录入" : userInfo.trainingLevel}}</text></view>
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
				userInfo: [],
				styles: {
					textFrameBackgroundColor: 'rgba(0,0,0,0)',
					textColor: 'rgba(0,0,0,0)',
				}
			}
		},
		computed: {
			async load() {
				let res = await uni.$api.getUserInfo()
				this.userInfo = res
			},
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
				this.$data.styles.textFrameBackgroundColor = app.$getThemeStyle(['info-frame-1']).background;
				this.$data.styles.textColor = app.$getThemeStyle(['color-1']).color;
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
	.group_2 {
		padding: 55rpx 48rpx 60rpx;
		overflow-y: auto;

		.space-y-36 {

			.group_3 {
				padding: 0 32rpx;

				.space-x-10 {

					&>view:not(:first-child),
					&>text:not(:first-child),
					&>image:not(:first-child) {
						margin-left: 20rpx;
					}

					.section {
						width: 24rpx;
						height: 24rpx;
						border-radius: 50%;
					}
				}
			}

			.space-x-46 {
				margin-left: 20rpx;
				padding: 36rpx 0;

				&>view:not(:first-child),
				&>text:not(:first-child),
				&>image:not(:first-child) {
					margin-left: 92rpx;
				}
			}
		}

		.group_4 {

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
				margin-top: 25rpx;
				margin-bottom: 36rpx;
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
			color: #999999;
		}
	}
</style>