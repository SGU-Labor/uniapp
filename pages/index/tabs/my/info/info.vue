<template>
	<em-page :em-styles="pageStyles">
		<em-header ref="myElement" class="header" title="个人信息详情" :em-styles="headerStyles"></em-header>
		<em-scroller class="scroller" :style="[$em.$getThemeStyle(['bg-color--1'])]">
		
		
		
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
		}
	}
</script>

<style lang="scss">
	/* 引入全局样式 */
	@import '@/common/css/app.css';
	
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
	
</style>