<template>
	<em-page class="tab-index" :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" ref="header" title="韶关学院劳动课" :showFilterButton=true :em-styles="headerStyles" @tabChange="filterLaborList"></em-header>

		<!-- 滑动列表 -->
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': this.$refs.header.height ? this.$refs.header.height + 'px' : '100px'}]" :refresherEnabled="true" :refresherTriggered="isOnRefresh" @onRefresh="onRefresh">
			<!-- 缺省页 -->
			<view v-if="laborList.length == 0" class="flex-col group">
				<image class="shrink-0 self-center image" src="https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/index/shrink-0 self-center image.png" />
				<text class="self-center text" :style="{'color': styles.laborTextColor}">啊哦！暂无数据哦~</text>
				<text class="self-center text_2">下拉也可以刷新</text>
				<view class="flex-col justify-start items-center relative group_2">
					<view class="flex-col justify-start items-center text-wrapper pos" @click="getLaborList()"><text class="text_3">刷新</text></view>
				</view>
			</view>

			<!-- 劳动课信息列表 -->
			<view v-if="laborList.length != 0" :style="{'padding-bottom': '80px'}">
				<!-- 一个显示框 -->
				<view class="flex-row items-center section_4 space-x-24" :style="{'background-color': styles.frameBackgroundColor}" v-for="(data,index) in laborList" :key="index">
					<view class="flex-col justify-start items-center image-wrapper_1" :style="{'background-color': styles.textFrameBackgroundColor}">
						<image class="image_5" :src="data.iskx == 0 ? 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/index/image_5 1.png' : 'https://gitee.com/ideloveyou/static/raw/main/SGU-Labor/images/pages/index/tabs/index/image_5 2.png'" />
					</view>

					<!-- 一个消息框 -->
					<view class="flex-col items-start flex-auto">
						<!-- 课程标题 -->
						<text class="text_4" :style="{'color': styles.laborTextColor}">{{data.ktzt}}</text>
						<!-- 授课老师、人数、学分- -->
						<view class="flex-row justify-evenly view">
							<view class="flex-col justify-start text-wrapper"><text class="font_7 text_5">{{data.skjs}}</text></view>
							<view class="flex-col justify-start text-wrapper-1"><text class="font_7 text_5">{{parseInt(data.pkrs)-parseInt(data.bmsyrs)}}/{{data.pkrs}}人</text>
							</view>
							<view class="flex-col justify-start text-wrapper-1"><text class="font_7 text_5">{{data.xf}}学分 {{data.zxs}}学时</text></view>
						</view>
						<!-- 地点 -->
						<view class="flex-col justify-start view_2" :style="{'background-color': styles.textFrameBackgroundColor}">
							<text class="font_7 text_6">
								{{data.ldkskdz}}
							</text>
						</view>
						<!-- 时间 -->
						<text class="font_2 text_13">报名时间: {{data.ldkxkkssj}} ~ {{data.ldkxkjssj.slice(6,)}}</text>
						<text class="font_2 text_13">起止时间: {{data.ldksksj}} ~ {{data.ldkxksj.slice(6,)}}</text>
						<!-- 按钮 -->
						<view class="flex-row items-center view_1">
							<!-- 是否已经报名 -->
							<!-- iskx == 0 未报名 -->
							<view v-if="data.iskx == 0" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="signUp(data.rownums)">
								<text class="font_6" :style="{'color': styles.laborTextColor}">未报名，请点击报名</text>
							</view>
							<!-- xksjfw == 1 可以取消报名 -->
							<view v-if="data.iskx == 1 && data.xksjfw == 1" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="signDown(data.rownums)">
								<text class="font_6" :style="{'color': styles.laborTextColor}">取消报名</text>
							</view>
							<!-- iskx == 1 已报名 -->
							<view v-if="data.iskx == 1 && data.isjs == 0" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="checkIn(data.rownums)">
								<text class="font_6" :style="{'color': styles.laborTextColor}">签到</text>
							</view>
							<view v-if="data.iskx == 1 && data.isjs == 0" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="checkOut(data.rownums)">
								<text class="font_6" :style="{'color': styles.laborTextColor}">签退</text>
							</view>
							<!-- isjs == 1 活动已经结束 -->
							<view v-if="data.isjs == 1" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}">
								<text class="font_6" :style="{'font-weight': 'bold','color' : 'red'}">活动已结束</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</em-scroller>

	</em-page>
</template>

<script>
	import mixin from '../../mixins/tab'
	import {
		title
	} from 'process'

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
				type: -1, //-1全部,0未报名,1已报名
				laborList: [],
				allLaborList: [],
				isOnRefresh: false,
				studentID: '',
				styles: {
					frameBackgroundColor: 'rgba(0,0,0,0)',
					textFrameBackgroundColor: 'rgba(0,0,0,0)',
					laborTextColor: 'rgba(0,0,0,0)',
					buttonStyles: {
						'border-color': 'rgba(0,0,0,0)',
						'background-color': 'rgba(0,0,0,0)',
					}
				}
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
				this.$data.styles.textFrameBackgroundColor = app.$getThemeStyle(['frame-2']).background;
				this.$data.styles.laborTextColor = app.$getThemeStyle(['color-1']).color;
				this.$data.styles.buttonStyles['border-color'] = app.$getThemeStyle(['labor-button'])['border-color'];
				this.$data.styles.buttonStyles['background-color'] = app.$getThemeStyle(['labor-button'])['background-color'];
			}
		},
		created() {
			this.$em = app.$em
		},
		methods: {
			async load() {
				await this.getStudentId()
				await this.getLaborList()
			},
			async show() {
				console.log('index index on show')
				await this.hasNewNotice()
			},
			hide() {
				console.log('index on hide')
			},
			//是否有新公告
			async hasNewNotice() {
				let res = await uni.$api.hasNewNotice()
				//有新公告
				if (res) {
					uni.showModal({
						title: '有新公告',
						content: '点击确认查看新通知',
						success: function(res) {
							if (res.confirm) {
								// 仅在微信小程序中使用wx调用震动api
								// #ifdef MP-WEIXIN
								wx.vibrateShort({
									type: 'medium'
								})
								// #endif
								uni.navigateTo({
									url: '/pages/index/tabs/my/notice/notice'
								})
							}
						}
					});
				}
			},
			async onRefresh() {
				// 下拉刷新的逻辑代码
				this.isOnRefresh = true
				await this.getLaborList()
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif
				this.isOnRefresh = false
			},
			//报名函数
			async signUp(rownums) {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif

				let laborData = this.allLaborList[this.allLaborList.length - rownums]
				uni.showModal({
					title: '提示',
					content: '是否报名',
					success: async function(res) {
						if (res.confirm) {
							let res = await uni.$api.signUp(laborData.jx0404id)
							uni.showModal({
								title: "提示",
								content: res.Msg,
								showCancel: false
							});
							await this.getLaborList()
						}
					}.bind(this)
				});
			},
			//取消报名函数
			async signDown(rownums) {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif

				let laborData = this.allLaborList[this.allLaborList.length - rownums]
				uni.showModal({
					title: '提示',
					content: '是否取消报名',
					success: async function(res) {
						if (res.confirm) {
							let res = await uni.$api.signDown(laborData.jx0404id)
							if (res.code) {
								uni.showModal({
									title: "提示",
									content: "取消报名成功",
									showCancel: false
								})
							} else {
								uni.showModal({
									title: "提示",
									content: res.msg,
									showCancel: false
								})
							}
							await this.getLaborList()
						}
					}.bind(this)
				})
			},
			//签到函数
			async checkIn(rownums) {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif

				let laborData = this.allLaborList[this.allLaborList.length - rownums]
				if (laborData.isjs == 1) {
					uni.showModal({
						title: "提示",
						content: "活动已经结束",
						showCancel: false
					});
					return
				}

				const completedLabor = uni.getStorageSync("completedLabor:" + this.studentID)[laborData.jx0404id]
				if (completedLabor.isCheckIn) {
					uni.showModal({
						title: "提示",
						content: "已签到，请勿重复签到",
						showCancel: false
					})
					return
				}

				uni.showModal({
					title: '提示',
					content: '是否签到',
					success: async function(res) {
						if (res.confirm) {
							let res = await uni.$api.checkIn(laborData.jx0404id)
							if (res.code == 200) {
								//获取completedLabor
								const completedLabor = uni.getStorageSync("completedLabor:" + this.studentID)
								//将该行数据isCheckIn设置为true
								completedLabor[laborData.jx0404id].isCheckIn = true
								//重新存储completedLabor
								uni.setStorageSync("completedLabor:" + this.studentID, completedLabor)

								uni.showModal({
									title: "提示",
									content: res.msg,
									showCancel: false
								});
							} else {
								uni.showModal({
									title: "提示",
									content: res.msg,
									showCancel: false
								});
							}
							await this.getLaborList()
						}
					}.bind(this)
				})
			},
			//签退函数
			async checkOut(rownums) {
				// 仅在微信小程序中使用wx调用震动api
				// #ifdef MP-WEIXIN
				wx.vibrateShort({
					type: 'medium'
				})
				// #endif

				let laborData = this.allLaborList[this.allLaborList.length - rownums]
				let startTime = new Date(laborData.ldksksj).getTime()
				let nowTime = new Date().getTime()

				if (startTime > nowTime) {
					uni.showModal({
						title: "提示",
						content: "活动还没开始",
						showCancel: false
					});
					return
				}

				if (laborData.isjs == 1) {
					uni.showModal({
						title: "提示",
						content: "活动已经结束",
						showCancel: false
					});
					return
				}

				const completedLabor = uni.getStorageSync("completedLabor:" + this.studentID)[laborData.jx0404id]
				if (completedLabor.isCheckOut) {
					uni.showModal({
						title: "提示",
						content: "已签退，请勿重复签退",
						showCancel: false
					})
					return
				}

				uni.showModal({
					title: '提示',
					content: '是否签退',
					success: async function(res) {
						if (res.confirm) {
							let res = await uni.$api.checkOut(laborData.jx0404id)
							if (res.code == 200) {
								//获取completedLabor
								const completedLabor = uni.getStorageSync("completedLabor:" + this.studentID)
								//将该行数据isCheckIn设置为true
								completedLabor[laborData.jx0404id].isCheckOut = true
								//重新存储completedLabor
								uni.setStorageSync("completedLabor:" + this.studentID, completedLabor)

								uni.showModal({
									title: "提示",
									content: res.msg,
									showCancel: false
								});
							} else {
								uni.showModal({
									title: "签到失败",
									content: res.msg,
									showCancel: false
								});
							}
							await this.getLaborList()
						}
					}.bind(this)
				})
			},
			upCompletedLabor() {
				//新建一个空白的对象用于储存新的completedLabor
				const newCompletedLabor = {}

				//存储未结束且已报名的新活动
				this.allLaborList.filter((item) => item.isjs === "0" && item.iskx == "1").map((item) => {
					newCompletedLabor[item.jx0404id] = {
						isCheckIn: false,
						isCheckOut: false
					}
				})

				//获取completedLabor
				const oldCompletedLabor = uni.getStorageSync("completedLabor:" + this.studentID)

				//覆盖存储已有的已完成劳动课中（未结束的劳动课）
				if (oldCompletedLabor) {
					for (let key in oldCompletedLabor) {
						this.allLaborList.forEach((allLaborItem) => {
							//取出已完成列表中未结束的劳动课
							if (key === allLaborItem.jx0404id && allLaborItem.isjs === "0") {
								newCompletedLabor[key] = oldCompletedLabor[key]
							}
						})
					}
				}

				//写入存储
				uni.setStorageSync("completedLabor:" + this.studentID, newCompletedLabor)
			},
			async getStudentId() {
				let res = await uni.$api.getUserInfo()
				this.studentID = res.studentID
			},
			async getLaborList() {
				//获取劳动课列表
				let res = await uni.$api.getLaborList()
				this.allLaborList = res.data
				//筛选劳动课
				this.filterLaborList(this.type)
				//更新已完成签到、签退的劳动课
				this.upCompletedLabor()
			},
			filterLaborList(type) {
				this.type = type
				this.laborList = this.allLaborList.filter((item) => {
					if (this.type === -1) {
						return item
					} else {
						return item.iskx == this.type
					}
				})
			}
		}
	}
</script>

<style lang="scss">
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

	//code.fun
	.section_4 {
		margin: 0 32.7rpx;
		margin-top: 20rpx;
		padding: 38.83rpx 24.52rpx 32.7rpx;
		border-radius: 31.68rpx;

		.image-wrapper_1 {
			padding: 24.52rpx 0;
			border-radius: 31.68rpx;
			width: 111.89rpx;
			height: 96.05rpx;

			.image_5 {
				width: 48.02rpx;
				height: 48.02rpx;
			}
		}

		.text_4 {
			color: #222222;
			font-size: 25rpx;
			font-family: SourceHanSansCN;
			line-height: 1.4;
		}

		.view {
			margin-top: 10rpx;
			padding: 6.13rpx 0;

			.text-wrapper {
				padding: 6.13rpx 0;
				background-color: #fff3e8;
				border-radius: 4.09rpx;
				height: 32.7rpx;

				.text_5 {
					margin-left: 8.17rpx;
					margin-right: 6.13rpx;
					color: #ff8e22;
				}
			}

			.text-wrapper-1 {
				padding: 6.13rpx 0;
				margin-left: 10rpx;
				border-radius: 4.09rpx;
				height: 32.7rpx;
				border: 1px solid rgba(255, 142, 34, 1);

				.text_5 {
					margin-left: 8.17rpx;
					margin-right: 6.13rpx;
					color: #ff8e22;
				}
			}

			.image_6 {
				border-radius: 4.09rpx;
				width: 89.92rpx;
				height: 31.68rpx;
			}

			.image_7 {
				border-radius: 4.09rpx;
				width: 177.79rpx;
				height: 31.68rpx;
			}
		}

		.view_2 {
			margin-top: 10rpx;
			margin-right: 20rpx;
			padding: 6.13rpx 0;
			border-radius: 4.09rpx;

			.text_6 {
				width: 100%;
				margin-left: 10rpx;
				margin-right: 10rpx;
				line-height: 1.2;
				color: #999999;
			}
		}

		.font_7 {
			font-size: 21.97rpx;
			font-family: SourceHanSansCN;
			line-height: 20.44rpx;
		}

		.font_2 {
			font-size: 24.01rpx;
			font-family: SourceHanSansCN;
			line-height: 22.48rpx;
			color: #999999;
		}

		.text_13 {
			margin-top: 10rpx;
			padding: 6.13rpx 0;
			white-space: nowrap;
		}

		.view_1 {
			margin-top: 20rpx;
			width: 346.39rpx;

			.button {
				border-style: solid;
				border-width: 0.5px;
				border-radius: 50rpx;
				overflow: hidden;
				width: 100rpx;
				height: 40rpx;
			}

			.text-wrapper_4 {
				flex: auto;
				margin-right: 22.5rpx;
			}

			.font_6 {
				font-size: 17.37rpx;
				font-family: SourceHanSansCN;
				margin: auto;
				color: #000000;
			}
		}
	}

	.space-x-24 {

		&>view:not(:first-child),
		&>text:not(:first-child),
		&>image:not(:first-child) {
			margin-left: 24.52rpx;
		}
	}

	//缺省页样式
	.group {
		padding: 85.83rpx 40.87rpx;
		border-radius: 70.5rpx;
		overflow: hidden;
		width: 500.68rpx;

		margin: auto auto auto auto;

		.image {
			width: 417.92rpx;
			height: 417.92rpx;
		}

		.text {
			margin-top: 22.48rpx;
			font-size: 23.5rpx;
			font-family: SourceHanSansCN;
			line-height: 21.97rpx;
		}

		.text_2 {
			margin-top: 28.61rpx;
			color: #999999;
			font-size: 16.35rpx;
			font-family: SourceHanSansCN;
			line-height: 15.33rpx;
		}

		.group_2 {
			margin-top: 49.05rpx;
			padding-top: 32.7rpx;

			.text-wrapper {
				padding: 24.52rpx 0 20.44rpx;
				background-color: #ff8f57;
				border-radius: 32.19rpx;
				width: 197.72rpx;

				.text_3 {
					color: #ffffff;
					font-size: 20.95rpx;
					font-family: SourceHanSansCN;
					line-height: 19.41rpx;
				}
			}

			.pos {
				position: absolute;
				left: 50%;
				top: 50%;
				transform: translate(-50%, -50%);
				box-shadow: 0 1px 4px #EEB4A3
			}
		}
	}
</style>