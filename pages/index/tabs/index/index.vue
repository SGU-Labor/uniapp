<template>
	<em-page class="tab-index" :em-styles="pageStyles">
		<em-header class="header" title="韶关学院劳动课" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller" @scroll="scroll" :scroll-top="scrollTop" :style="[$em.$getThemeStyle(['bg-color--1'])]">
			<view class="" style="padding-bottom: 80px;">
				<view :style="[{'height': '80px','justify-content':'center'},{'margin-top': headerHeight+10+'px'}]">
					
					<view class="tab-index-head" >
						<view class="tab-item" v-for="item in tabList" @click="tabClick(item.tabname)" :style="{'background-color':item.color}">
							<em-icon :style="{'font-size': '20px','color':item.color=='rgba(255, 142, 34, 1)' ? 'rgb(255,255,255)' :'rgba(255, 142, 34, 1)'}" :name="item.iconName" :unicode="item.iconUnicode"></em-icon>
							<text :style="{'color':item.color=='rgba(255, 142, 34, 1)' ? 'rgb(255,255,255)' :'rgba(255, 142, 34, 1)'}">{{item.tabname}}</text>
						</view>
					</view>
				</view>
				<view class="index-content" v-for="data in dataList">
					<view class=""  style="flex-direction: row;justify-content: space-around;align-items: center;height: 80%;padding-top: 7px;">
						<view style="width: 42px;height: 40px;background-color: rgba(245, 245, 245, 1);line-height: 40px;border-radius: 7px;">
							<em-icon style="font-size: 20px;color:rgba(255, 142, 34, 1) ;" name="remixicon" :unicode="'\uf117'" ></em-icon>
						</view>
						<view class="" style="width: 75%;height: 100%;justify-content: space-around;">
							<text style="font-size: 18px;">{{data.ktzt}}</text>
							<view style="color:rgba(255, 142, 34, 1);font-size: 10px;flex-direction: row;">
							<text style="background-color: rgba(255, 243, 232, 1);padding: 3px;">{{data.skjs}}</text>
							<text style="padding: 3px;border: 1px solid rgba(255, 142, 34, 1);margin: auto 7px;">{{parseInt(data.pkrs)-parseInt(data.bmsyrs)}}/{{data.pkrs}}人</text>
							<text style="padding: 3px;border: 1px solid rgba(255, 142, 34, 1);">{{data.xf}}学分 {{data.zxs}}学时</text>
							
							</view>
							<text style="color:  rgba(153, 153, 153, 1);background-color:  rgba(245, 245, 245, 1);width:fit-content;border-radius: 7px;padding: 3px;">{{data.ldkskdz}}</text>
							<text style="color:  rgba(153, 153, 153, 1);border-radius: 2px;font-size: 14px;">报名时间：{{data.ldkxkkssj}}</text>
							<text style="color:  rgba(153, 153, 153, 1);border-radius: 2px;font-size: 14px;">活动起止时间：{{data.ldksksj}}</text>
						</view>
						
					</view>
					<view class="index-btn">
						<!-- <text>ss</text> -->
						<button  size="mini" @click="indexbtn">ss</button>
						<button  size="mini" style="margin: 0 25px;" @click="indexbtn">ww</button>
						<button  size="mini" @click="indexbtn" >srr</button>
						<!-- <button>ee</button> -->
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
				headerHeight:0,
				tabList:[
					{
						tabname:"全部",
						iconName: 'remixicon',
						iconUnicode: '\uef57',
						color:"rgba(255, 142, 34, 1)"
					},{
						tabname:"未报名",
						iconName: 'remixicon',
						iconUnicode: '\uEB23',
						color:"rgb(255,255,255)"
					},{
						tabname:"已报名",
						iconName: 'remixicon',
						iconUnicode: '\uF117',
						color:"rgb(255,255,255)"
					}
				],
				dataList:[
					
				],
				scrollTop: 0
			}
		},
		
		computed: {
			...mapState([
				'systemInfo'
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
		mounted() {
			
			uni.createSelectorQuery().in(this).select(".header").boundingClientRect(rect => {
			        this.headerHeight = rect.height
			    }).exec()
		
					
		},
		created() {
			
			
			this.$em = app.$em
		},
		onReady() {
			   
		},
		methods: {
			async load() {
				const {data:res} = await uni.$http.post("/student/ldkxk_list?type=0");
				if (res.code==1){
					this.dataList=res.data
				}else{
					uni.redirectTo({
						url:"/pages/login/login"
					})
				}
			},
			show() {
				console.log('index index on show')
				// this.marginTops="106"
				console.log("ee")
				
			},
			hide() {
				console.log('index on hide')
			},
			tabClick(name){
				console.log(name)
				this.tabList.filter(item=>{
					console.log(item.color)
					if(item.tabname==name){
						item.color="rgba(255, 142, 34, 1)"
					}else{
						item.color="rgb(255,255,255)"
					}
					
				})
			},
			indexbtn(){
				console.log("ee")
				
			},
			  scroll(e) {
				  console.log("gun");
			       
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
	.index-content{
		width: 95%;
		height: 220px;
		margin: 0 auto;
		margin-top: 20px;
		border-radius: 16px;
		background: rgba(255, 255, 255, 1);
		justify-content: space-between;
		
		
	}
	
	.tab-index-head{
		width: 80%;
		height: 80%;
		margin: 0 auto;
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;
		
		.tab-item{
			width: 60px;
			height: 70px;    
			border-radius: 20px;
			justify-content: space-around;
			align-items: center;
		}
	}
	.index-btn{
		flex-direction: row;
		justify-content: flex-end;
		align-items: center;
		// height: 17%;
	}
	button{
		border-radius: 5px;
		background-color:rgba(255, 142, 34, 1);
		line-height: 12%;
		
	}
</style>