<template>
	<em-page class="tab-index" :em-styles="pageStyles">
		<!-- 头部 -->
		<em-header class="header" title="韶关学院劳动课" :showFilterButton=true :em-styles="headerStyles"></em-header>

		<!-- 滑动列表 -->
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1']),{'margin-top': headerHeight + 'px'}]" :refresherEnabled="true" :refresherTriggered="isOnRefresh" @onRefresh="onRefresh">
			<!-- 缺省页 -->
			<view v-if="laborList.length == 0" class="flex-col group">
				<image class="shrink-0 self-center image" src="https://foruda.gitee.com/images/1693404113791083516/7323c942_9532490.png" />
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
					<view class="flex-col justify-start items-center image-wrapper_1">
						<image class="image_5" src="https://foruda.gitee.com/images/1693381962367239421/86339800_9532490.png" />
					</view>
					<view class="flex-col items-start flex-auto">
						<text class="text_4" :style="{'color': styles.laborTextColor}">{{data.ktzt}}</text>
						<view class="flex-row justify-evenly view">
							<view class="flex-col justify-start text-wrapper"><text class="font_7 text_5">{{data.skjs}}</text></view>
							<view class="flex-col justify-start text-wrapper-1"><text class="font_7 text_5">{{parseInt(data.pkrs)-parseInt(data.bmsyrs)}}/{{data.pkrs}}人</text></view>
							<view class="flex-col justify-start text-wrapper-1"><text class="font_7 text_5">{{data.xf}}学分 {{data.zxs}}学时</text></view>
						</view>
						<view class="flex-col justify-start view_2"><text class="font_7 text_6">{{data.ldkskdz}}</text></view>
						<text class="font_2 text_13">报名时间: {{data.ldkxkkssj}} ~ {{data.ldkxkjssj.slice(6,)}}</text>
						<text class="font_2 text_14">起止时间: {{data.ldksksj}} ~ {{data.ldkxksj.slice(6,)}}</text>
						<view class="flex-row items-center view_1">
							<!-- 是否已经报名 -->
							<!-- iskx == 0 未报名 -->
							<view v-if="data.iskx == 0" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="signUp(data.rownums)">
								<text class="font_6">报名</text>
							</view>
							<!-- xksjfw == 1 可以取消报名 -->
							<view v-if="data.iskx == 1 && data.xksjfw == 1" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="signDown(data.jx0404id)">
								<text class="font_6">取消报名</text>
							</view>
							<!-- iskx == 1 已报名 -->
							<view v-if="data.iskx == 1" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="checkIn(data.rownums)">
								<text class="font_6">签到</text>
							</view>
							<view v-if="data.iskx == 1" class="flex-col justify-start items-center text-wrapper_4 button" :style="{'border-color': styles.buttonStyles['border-color'],'background-color' : styles.buttonStyles['background-color']}" @click="checkOut(data.rownums)">
								<text class="font_6">签退</text>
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
		mapState
	} from 'vuex'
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
				laborList: [{
						"zxs": "2", //学时
						"isjs": "1",
						"ldkxksj": "2023-04-29 10:08", //活动起止时间（结束）
						"ldkskdz": "丁香苑文化长廊仅限20级", //活动地点及联系方式
						"ldksksj": "2023-04-29 08:08", //活动起止时间（开始）
						"bmsyrs": "0", //剩余报名人数
						"jx02id": "FA4962D2702749D2BE0FB58B1C42D5BC",
						"skjs": "杨炜成", //授课老师
						"kcmc": "劳动",
						"cjsj": "2023-04-28 21:26:02",
						"ldkxkjssj": "2023-04-28 22:25", //活动报名时间（结束）
						"pkrs": "50", //限定人数
						"ldkxkkssj": "2023-04-28 21:25", //活动报名时间（开始）
						"rownums": "5",
						"ktzt": "期末试卷归档整理",
						"xf": "0.125", //学分
						"jx0404id": "202220232019467", //不需要渲染但要保存，因为签到接口需要这个值
						"wkcmk": "",
						"kcbh": "N0007700",
						"iskx": "1",
						"xnxq": "2022-2023-2", //学年学期
						"xksjfw": "0"
					},
					{
						"zxs": "2",
						"isjs": "1",
						"ldkxksj": "2023-03-02 20:00",
						"ldkskdz": "丁香苑(仅限20计科)",
						"ldksksj": "2023-03-02 18:00",
						"bmsyrs": "3",
						"jx02id": "FA4962D2702749D2BE0FB58B1C42D5BC",
						"skjs": "杨炜成",
						"kcmc": "劳动",
						"cjsj": "2023-03-02 14:47:23",
						"ldkxkjssj": "2023-03-02 17:59",
						"pkrs": "100",
						"ldkxkkssj": "2023-03-02 17:00",
						"rownums": "4",
						"ktzt": "期末试卷归档整理",
						"xf": "0.125",
						"jx0404id": "202220232015797",
						"wkcmk": "",
						"kcbh": "N0007700",
						"iskx": "1",
						"xnxq": "2022-2023-2",
						"xksjfw": "0"
					},
					{
						"zxs": "2",
						"isjs": "1",
						"ldkxksj": "2023-03-02 16:50",
						"ldkskdz": "明德区丁香苑",
						"ldksksj": "2023-03-02 14:50",
						"bmsyrs": "0",
						"jx02id": "FA4962D2702749D2BE0FB58B1C42D5BC",
						"skjs": "邓晓彤",
						"kcmc": "劳动",
						"cjsj": "2023-03-02 10:09:43",
						"ldkxkjssj": "2023-03-02 12:08",
						"pkrs": "40",
						"ldkxkkssj": "2023-03-02 10:08",
						"rownums": "3",
						"ktzt": "后勤处:校园分片区保洁与维护工作(必选项目)",
						"xf": "0.125",
						"jx0404id": "202220232015786",
						"wkcmk": "",
						"kcbh": "N0007700",
						"iskx": "1",
						"xnxq": "2022-2023-2",
						"xksjfw": "0"
					},
					{
						"zxs": "2",
						"isjs": "1",
						"ldkxksj": "2023-02-28 14:00",
						"ldkskdz": "善德楼原南1教学楼D203",
						"ldksksj": "2023-02-28 12:00",
						"bmsyrs": "0",
						"jx02id": "FA4962D2702749D2BE0FB58B1C42D5BC",
						"skjs": "张海英",
						"kcmc": "劳动",
						"cjsj": "2023-02-28 09:55:00",
						"ldkxkjssj": "2023-02-28 11:40",
						"pkrs": "80",
						"ldkxkkssj": "2023-02-28 09:52",
						"rownums": "2",
						"ktzt": "后勤处:校园分片区保洁与维护工作(必选项目)",
						"xf": "0.125",
						"jx0404id": "202220232015656",
						"wkcmk": "",
						"kcbh": "N0007700",
						"iskx": "1",
						"xnxq": "2022-2023-2",
						"xksjfw": "0"
					},
					{
						"zxs": "2",
						"isjs": "1",
						"ldkxksj": "2023-02-27 16:30",
						"ldkskdz": "明德区蔷薇苑",
						"ldksksj": "2023-02-27 14:30",
						"bmsyrs": "0",
						"jx02id": "FA4962D2702749D2BE0FB58B1C42D5BC",
						"skjs": "邓晓彤",
						"kcmc": "劳动",
						"cjsj": "2023-02-27 10:41:26",
						"ldkxkjssj": "2023-02-27 12:40",
						"pkrs": "20",
						"ldkxkkssj": "2023-02-27 10:40",
						"rownums": "1",
						"ktzt": "后勤处:校园分片区保洁与维护工作(必选项目)",
						"xf": "0.125",
						"jx0404id": "202220232015621",
						"wkcmk": "",
						"kcbh": "N0007700",
						"iskx": "1",
						"xnxq": "2022-2023-2",
						"xksjfw": "0"
					}
				],
				isOnRefresh: false,
				styles: {
					frameBackgroundColor: 'rgba(0,0,0,0)',
					laborTextColor: 'rgba(0,0,0,0)',
					buttonStyles: {
						'border-color': 'rgba(0,0,0,0)',
						'background-color': 'rgba(0,0,0,0)',
					}
				}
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
		mounted() {

		},
		created() {
			this.$em = app.$em
		},
		onReady() {

		},
		methods: {
			async load() {
				// await this.getLaborList()
			},
			show() {
				console.log('index index on show')
			},
			hide() {
				console.log('index on hide')
			},
			async onRefresh() {
				// 你的下拉刷新的逻辑代码
				this.isOnRefresh = true
				await this.getLaborList()
				this.isOnRefresh = false
			},
			//报名函数
			signUp() {

			},
			//取消报名函数
			signDown() {

			},
			//签到函数
			async checkIn(rownums) {
				let laborData = this.laborList[this.laborList.length - rownums]
				let startTime = new Date(laborData.ldksksj).getTime() - 1 * 60 * 60 * 1000
				let endTime = new Date(laborData.ldkxksj).getTime()
				let nowTime = new Date().getTime()

				if (nowTime < startTime) {
					uni.showModal({
						title: "提示",
						content: "活动还没开始",
						showCancel: false
					});
					return
				}

				if (nowTime > endTime) {
					uni.showModal({
						title: "提示",
						content: "活动已经结束",
						showCancel: false
					});
					return
				}

				uni.showModal({
					title: '提示',
					content: '是否进行签到',
					success: async function(res) {
						if (res.confirm) {
							let res = await uni.$api.checkIn(laborData.jx0404id)
							uni.showModal({
								title: "提示",
								content: res.msg,
								showCancel: false
							});
						}
					}
				});
			},
			//签退函数
			async checkOut(rownums) {
				let laborData = this.laborList[this.laborList.length - rownums]
				let startTime = new Date(laborData.ldksksj).getTime()
				let endTime = new Date(laborData.ldkxksj).getTime() + 1 * 60 * 60 * 1000
				let nowTime = new Date().getTime()

				if (nowTime < startTime) {
					uni.showModal({
						title: "提示",
						content: "活动还没开始",
						showCancel: false
					});
					return
				}

				if (nowTime > endTime) {
					uni.showModal({
						title: "提示",
						content: "活动已经结束",
						showCancel: false
					});
					return
				}

				uni.showModal({
					title: '提示',
					content: '是否进行签退',
					success: async function(res) {
						if (res.confirm) {
							let res = await uni.$api.checkOut(laborData.jx0404id)
							uni.showModal({
								title: "提示",
								content: res.msg,
								showCancel: false
							});
						}
					}
				})
			},
			async getLaborList() {
				let res = await uni.$api.getLaborList()
				this.laborList = res.data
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
			background-color: #f5f5f5;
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
			margin-top: 10.22rpx;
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
			background-color: #f5f5f5;
			border-radius: 4.09rpx;

			.text_6 {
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
			margin-top: 16.35rpx;
			line-height: 21.97rpx;
			white-space: nowrap;
		}

		.text_14 {
			margin-top: 22.48rpx;
			white-space: nowrap;
		}

		.view_1 {
			margin-top: 14.31rpx;
			width: 346.39rpx;

			.button {
				border-style: solid;
				border-width: 0.8px;
				padding: 14.31rpx 0;
				border-radius: 50rpx;
				overflow: hidden;
				width: 108.31rpx;
				height: 43.43rpx;
			}

			.text-wrapper_4 {
				flex: 1 1 108.31rpx;
				margin-left: 6.13rpx;
			}

			.font_6 {
				font-size: 17.37rpx;
				font-family: SourceHanSansCN;
				line-height: 15.84rpx;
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