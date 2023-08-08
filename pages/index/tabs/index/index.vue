<template>
	<em-page class="tab-index" :em-styles="pageStyles">
		<em-header class="header" title="韶关学院劳动课" :em-styles="headerStyles"></em-header>
		
			<view :style="[{'height': '120px'},{'margin-top': conTop}]">
				
				<view class="tab-index-head" >
					<view class="tab-item" v-for="item in tabList" @click="tabClick(item.tabname)" :style="{'background-color':item.color}">
						<em-icon style="font-size: 20px;" :name="item.iconName" :unicode="item.iconUnicode"></em-icon>
						<text :style="{'color':item.color=='rgba(255, 142, 34, 1)' ? 'rgb(255,255,255)' :'rgba(255, 142, 34, 1)'}">{{item.tabname}}</text>
					</view>
				</view>
			</view>
			<view class="index-content">
				<view class="" v-for="data in dataList" style="flex-direction: row;justify-content: space-around;align-items: center;height: 75%;">
					<view style="width: 42px;height: 40px;background-color: rgba(245, 245, 245, 1);line-height: 40px;border-radius: 7px;">
						<em-icon style="font-size: 20px;" :name="tabList[0].iconName" :unicode="tabList[0].iconUnicode"></em-icon>
					</view>
					<view class="" style="width: 75%;height: 100%;justify-content: space-around;">
						<text style="font-size: 22px;">{{marginTops}}</text>
						<view style="color:rgba(255, 142, 34, 1);font-size: 10px;flex-direction: row;">
						<text style="background-color: rgba(255, 243, 232, 1);padding: 3px;">呼唤</text>
						<text style="padding: 3px;border: 1px solid rgba(255, 142, 34, 1);margin: auto 7px;">15/50人</text>
						<text style="padding: 3px;border: 1px solid rgba(255, 142, 34, 1);">0.125学分 2学时</text>
						
						</view>
						<text style="color:  rgba(153, 153, 153, 1);background-color:  rgba(245, 245, 245, 1);width:fit-content;border-radius: 7px;padding: 3px;">丁香fdggrtgrfg</text>
						<text style="color:  rgba(153, 153, 153, 1);border-radius: 2px;">dddd</text>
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
				
				tabList:[
					{
						tabname:"全部",
						iconName: 'remixicon',
						iconUnicode: '\ueecc',
						color:"rgba(255, 142, 34, 1)"
					},{
						tabname:"未报名",
						iconName: 'remixicon',
						iconUnicode: '\ueecc',
						color:"rgb(255,255,255)"
					},{
						tabname:"已报名",
						iconName: 'remixicon',
						iconUnicode: '\ueecc',
						color:"rgb(255,255,255)"
					}
				],
				dataList:[
					{
						"zxs": "2",//学时
						"xf": "0.125",//学分
						"pkrs": "50",//限定人数
						"ldkxkkssj": "2023-04-28 21:25",//活动报名时间（开始）
						"skjs": "杨炜成",//授课老师
						"ldkxksj": "2023-04-29 10:08",//活动起止时间（结束）
						"ldkskdz": "丁香苑文化长廊仅限20级",//活动地点及联系方式
						"ldksksj": "2023-04-29 08:08",//活动起止时间（开始）
					}
				]
			}
		},
		
		computed: {
			...mapState([
				'systemInfo','conTop'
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
			// this.marginTop=90
			
		},
		created() {
			
			
			this.$em = app.$em
		},
		onReady() {
			   // let info = uni.createSelectorQuery().in(this).select(".header");
			   //                                          info.boundingClientRect(function(data) { //data - 各种参数
			   //                                          console.log("得到布局位置信息" + JSON.stringify(data));
			   //                                              console.log("data.height>" +data.height); // 获取元素宽度
			   //                                               this.marginTops=data.height
						// 									 console.log(this.marginTops)
			   //                                                console.log("节点离页面顶部的距离为" + data.top);
			   //                                              // _this.domHeight = data/.height;
			   //                                          }).exec()
			        
			                    
			// this.marginTops="90"
			// uni.createSelectorQuery().in(this).select('.header').boundingClientRect(function (rect) {
			  
			//   this.marginTops = String(rect.height) 
			//   console.log(this.marginTops)
			// }).exec()
		},
		methods: {
			load() {
				console.log('index on load')
				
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
				console.log(this.conTop)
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

	.index-content{
		width: 90%;
		height: 180px;
		margin: 0 auto;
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