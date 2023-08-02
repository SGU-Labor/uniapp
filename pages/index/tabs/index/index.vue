<template>
	<em-page class="tab-index" :em-styles="pageStyles">
		<em-header class="header" title="韶关学院劳动课" :em-styles="headerStyles"></em-header>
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
			},
			headerLeftBtns() {
				return [{
					iconUnicode: '\uf0d1',
					styles: {
						btn: app.$getThemeStyle(['bg-color-103']),
						icon: app.$getThemeStyle(['color-103'])
					}
				}]
			},
			headerRightBtns() {
				return [{
					iconUnicode: '\ueae5',
					styles: {
						btn: app.$getThemeStyle(['bg-color-104']),
						icon: app.$getThemeStyle(['color-104'])
					}
				}]
			}
		},
		created() {
			this.$em = app.$em
		},
		methods: {
			load() {
				console.log('index on load')
			},
			show() {
				console.log('index index on show')
			},
			hide() {
				console.log('index on hide')
			},
			scroll(e) {
				if (e.scrollBottom <= 150) {
					this.loadmore()
				}
			},
			loadmore() {
				if (this.loadmoreState === 'loadmore') {
					console.log('index on loadmore')
					this.getGoodsList()
				}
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
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		z-index: 100;
	}
</style>