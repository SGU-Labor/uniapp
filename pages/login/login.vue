<template>

		<view style="background-color: rgba(249, 249, 249, 1);padding-top: 50px;width:100%;height: 100%;">
			<view class="" style="display: flex;width: 100%;height: 30%;justify-content: center;align-items: center;margin-bottom: 50px;">
				<img src="https://img.js.design/assets/img/624f949579ea515d8ee63f70.png" alt="" style="width: 30%;height: 100px;margin-right: -70px;margin-top: 70px;">
				<img src="https://img.js.design/assets/img/624f9495350985e2a9a63dfc.png" alt="" style="width: 70%;">
			</view>
			<form @submit="login"  >
				<view class="uni-form-item uni-column">
					 <em-icon style="font-size: 20px;" :name="usericon.iconName" :unicode="usericon.iconUnicode"></em-icon>
					
					<input type="text" placeholder="请输入账号" style="width: 80%;font-size: 14px;margin-left: 5px;">
					
				</view>
				<view class="uni-form-item uni-column">	
				    <em-icon style="font-size: 20px;" :name="passwordicon[0].iconName" :unicode="passwordicon[0].iconUnicode"></em-icon>
					
					<input :type="type" placeholder="请输入账号密码" style="width: 70%;font-size: 14px;margin-left: 5px;">
					<view  @click="showpwt" style="width: 20%;">
						<em-icon style="font-size: 20px;" :name="passwordicon[1].iconName" :unicode="passwordicon[1].iconUnicode"></em-icon>
					</view>
					
				</view>
				<view class="" style="width: 90%;margin:0px auto">
					<label class="radio" :style="[{'display': 'flex','align-items': 'center','font-size': '12px', 'padding-left': '10px','color':rempwtColor}] " @click="rempwt">
						<view :style="{'border': '1px solid ' + rempwtColor}" class="circle-view">
					    <view :style="[{'width': '6px','height': '6px'},{'border-radius': '7px'},{'background-color': rempwtColor}]">					
					    </view>
					</view>记住密码</label>
				</view>
				<view  >
						<button form-type="submit" class="uni-form-item" style="background-color: rgba(69, 175, 155, 1);text-align: center;color: white;line-height: 88rpx;">登录</button>
				</view>
			</form>
			
		</view>
		
	
	
</template>

<script>
	
	export default {
		data() {
			return {
				statusBarHeight:0,
				remflag:false,
				rempwtColor:"rgba(196, 196, 196, 1)",
				usericon:{
					iconName: 'remixicon',
					iconUnicode: '\uf264',
				},
				passwordicon:[
					{
						iconName: 'remixicon',
						iconUnicode: '\ueecc',
					},
					{
						iconName: 'remixicon',
						iconUnicode: '\uecb5',
					}
				],
				value:"",
				form:{
					name:"",
					intro:""
				},
				type:"password"
			}
		},
		onReady() {
			this.statusBarHeight = uni.getSystemInfoSync().statusBarHeight
			console.log("wwe")
			console.log(this.statusBarHeight)
		},
		
		methods: {
			//显示密码与否
			showpwt(){
				console.log("wwss")
				this.type = this.type == "password" ? "text" : "password"
			},
			//记住密码
			rempwt(){
				
				this.remflag = !this.remflag
				
				this.rempwtColor = this.remflag ? "rgba(42, 192, 124, 1)" : "rgba(196, 196, 196, 1)"

			},
			//登录验证
			login(){
				console.log("login")
				uni.navigateTo({
					url:'/pages/tab/tab'
				})
			}
		}
	}
</script>

<style>
	uni-page-body,page{
		height: 100%;
	}
	.circle-view{
		width: 10px;
		height: 10px;
		border-radius: 10px;
		margin-right: 7px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	.uni-form-item {
		width: 90%;
		height: 88rpx;
		opacity: 1;
		border-radius: 52.5px;
		background: rgba(255, 255, 255, 1);
		box-shadow: 0px 0px 28px 7px rgba(193, 217, 206, 0.26);
		padding-left: 10px;
		margin:20px auto
		

	}
	.uni-column{
		display: flex;
		flex-direction: row;
		align-items: center;
	}
</style>
