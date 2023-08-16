<template>

		<view style="background-color: rgba(249, 249, 249, 1);padding-top: 50px;width:100%;height: 100%;">
			<view class="" style="display: flex;width: 100%;height: 30%;;">
				<img src="https://img.js.design/assets/img/624f949579ea515d8ee63f70.png" alt="" style="width: 30%;height: 50%;position: relative;top: 45%;left: 24%;">
				<img src="https://img.js.design/assets/img/624f9495350985e2a9a63dfc.png" alt="" style="width: 70%;height: 100%;">
			</view>
			<form @submit="login"  :model="userform" @reset="formReset" ref="userform">
				<view class="uni-form-item uni-column">
					 <em-icon style="font-size: 20px;" :name="usericon.iconName" :unicode="usericon.iconUnicode"></em-icon>
					
					<input  type="text"  v-model="userform.name" placeholder="请输入账号" style="width: 80%;font-size: 14px;margin-left: 5px;">
					
				</view>
				<view class="uni-form-item uni-column" style="position: relative;">	
				    <em-icon style="font-size: 20px;" :name="passwordicon[0].iconName" :unicode="passwordicon[0].iconUnicode"></em-icon>
					
					<input :password="openPassword" @focus="focus" v-model="userform.intro"  placeholder="请输入账号密码" style="width: 70%;font-size: 14px;margin-left: 5px;">
					<view  @click="showpwt" style="width: 50px;position: absolute;right: 0;">
						<em-icon style="font-size: 20px;" :name="passwordicon[1].iconName" :unicode="passwordicon[1].iconUnicode"></em-icon>
					</view>
					
				</view>
				<view class="" style="width: 30%;margin-left:5%">
					<label class="radio" :style="[{'display': 'flex','align-items': 'center','font-size': '12px', 'padding-left': '10px','color':rempwtColor}] " @click="rempwt">
						<view :style="{'border': '1px solid ' + rempwtColor}" class="circle-view">
					    <view :style="[{'width': '6px','height': '6px'},{'border-radius': '7px'},{'background-color': rempwtColor}]">					
					    </view>
					</view>记住密码</label>
				</view>
				<view >
					 <button form-type="reset" ref="resrtBtn" style="display:none;">Reset</button>

						<button form-type="submit" class="uni-form-item" style="background-color: rgba(69, 175, 155, 1);text-align: center;color: white;line-height: 88rpx;">登录</button>
				</view>
			</form>
			
		</view>
		
	
	
</template>

<script>
	
	export default {
		data() {
			return {
				
                openPassword: true,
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
				userform:{
					name:"",
					intro:""
				},
				
				type:"password"
			}
		},
		onReady() {
			
		},
		
		methods: {
			//显示密码与否
			showpwt(){
				console.log("wwss")
				
             this.openPassword = !this.openPassword
				
			},
			//记住密码
			rempwt(){
				
				this.remflag = !this.remflag
				
				this.rempwtColor = this.remflag ? "rgba(42, 192, 124, 1)" : "rgba(196, 196, 196, 1)"

			},
			//保存密码
			focus(){
			
				const pwt = uni.getStorageSync("pwt")
				
				if (pwt&&this.userform.intro==""){
					console.log("ooo");
					uni.showModal({
						content:"是否输入保存的密码",
						success:()=>{
							this.userform.intro=pwt
						}
					})
				}
			},
			//登录验证
			async login(){
				
				if (this.userform.name!==""&&this.userform.intro!==""){
				
					let params={
						userNo:this.userform.name,
						pwd:this.userform.intro
					}
					const {data:res} = await uni.$http.get("/login",params);
					
						if(res.code==1){
							
							uni.setStorageSync("token",res.data.token)
							
							if(this.remflag){
								console.log(this.userform.intro);
								uni.setStorageSync("pwt",this.userform.intro)
							}else{
								uni.removeStorageSync("pwt")
							}
							//重置form
							this.userform = this.$options.data().userform
							uni.navigateTo({
								url:'/pages/index/index'
							})
						}else{
							uni.showModal({
								content:"用户名或密码错误"
							})
						}
					
				}else{
				
					uni.showModal({
						content:"请输入用户名或密码"
					})
				}
				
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
