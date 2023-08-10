<template>
	<em-page class="tab-my" :em-styles="pageStyles">
		<em-header class="header" title="个人中心" :em-styles="headerStyles"></em-header>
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
			
				
			
			}
		},
		props:['userList'],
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
		created() {
			this.$em = app.$em
		},
		methods: {
			...mapMutations(["saveName"]),
			async load() {
				console.log("dd");
				console.log(this.userlist);
				// const {data:res} = await uni.$http.post("/student/my");
				// if (res.code==1){
					
				// 	this.userlist=res.data[0]
				// 	console.log(this.userlist);
				// 	this.saveName(this.userlist.name)
					
				// }
			},
			show() {
				console.log('my on show')
			},
			hide() {
				console.log('my on hide')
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
</style>