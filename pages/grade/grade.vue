<template>
	<em-page class="tab-grade" :em-styles="pageStyles">
		<em-header class="header" title="学分" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller"  :style="[$em.$getThemeStyle(['bg-color--1'])]">
		<view :style="{'margin-top': headerHeight-70+'px'}">
			<text>{{headerStyles.title.color}}</text>
		</view>
	
	</em-scroller>
	</em-page>
	
</template>

<script>
	import mixin from '../index/mixins/tab'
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
		onLoad(option) {
			const item = JSON.parse(decodeURIComponent(option.item))
			console.log(item)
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
		   
		},
		methods: {
			...mapMutations(["saveName"]),
			async load() {
				console.log("ddd");
				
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
	 view,
	 label,
	 swiper-item,
	 scroll-view {
	   display:flex;
	   flex-direction:column;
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
</style>