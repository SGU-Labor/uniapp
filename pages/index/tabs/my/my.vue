<template>
	<em-page class="tab-my" :em-styles="pageStyles">
		<em-header class="header" title="个人中心" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller"  :style="[$em.$getThemeStyle(['bg-color--1'])]">
		<view :style="{'color':headerStyles.title.color, 'margin-top': headerHeight-70+'px'}">
			<view style="align-items: center;">
				<image src="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/shuijiao.jpg" mode="scaleToFill" style="width: 100px;height: 100px;border-radius: 100px">
				<text style="margin: 10px;">{{userinfo.name}}</text>
				<text>{{userinfo.studentID}}</text>
			</view>
			<view class="info" style="color: #292929;">
				<text style="border-bottom: 1px solid rgba(153, 153, 153, 0.5);">学校：{{userinfo.school}}</text>
				<text style="border-bottom: 1px solid rgba(153, 153, 153, 0.5);">院系：{{userinfo.academy}}</text>
				<text style="border-bottom: 1px solid rgba(153, 153, 153, 0.5);">班级：{{userinfo.className}}</text>
				<text style="border-bottom: 1px solid rgba(153, 153, 153, 0.5);">所在年级：{{userinfo.inGrade}}</text>
				<text>学时学分：<text @tap="toDetail" style="color: cornflowerblue;text-decoration: none;">{{Gradeinfo.ldkzxf}}/{{Gradeinfo.ldkzxs}}</text></text>
			</view>
		</view>
	</em-scroller>
	</em-page>
	
</template>

<script>
	import mixin from '../../mixins/tab'
	import {
		mapState,mapMutations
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
		mixins: [mixin],
		data() {
			return {
				Gradeinfo:{}
				
			
			}
		},
		computed: {
			...mapState([
				'systemInfo',
				'userinfo',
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
			}
		},
		created() {
			this.$em = app.$em
		},
		mounted() {
		    this.gettotal()
		},
		methods: {
			...mapMutations(["saveName"]),
			async load() {
				console.log("dd");
				
			},
			show() {
				console.log('my on show')
			},
			hide() {
				console.log('my on hide')
			},
			async gettotal(){
				const {data:res} = await uni.$http.get("/student/ldkxk_hdlist")
				if (res.code==1){
					this.Gradeinfo=res.data
				}
			},
			toDetail(){
				uni.navigateTo({
					url:'/pages/grade/grade?item='+encodeURIComponent(JSON.stringify(this.Gradeinfo.ldklist))
				})
			}
		}
	
	}
</script>

<style>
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
	  .info{
		  line-height: 50px;
		  background-color:rgba(255, 255, 255, 1.0);
		  text-align: center;
		  margin-top: 20px;border-radius: 20px;
		 
	  }
</style>