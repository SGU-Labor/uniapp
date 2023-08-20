<script>
	import Util from '@/common/js/util'
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: async function() {
			//每次打开页面检查登录信息
			await Util.inspectoscope()
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/* 引入全局样式 */
	@import "@/common/css/app.css";
</style>