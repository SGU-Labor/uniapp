<script>
	import remixicon from './emui/components/em-icon/iconfont/remixicon/remixicon.js'
  export default {
  	onLaunch: function() {
  		console.log('App Launch')
  	},
  	onShow: function() {
  		console.log('App Show')
  	},
  	onHide: function() {
  		console.log('App Hide')
  	}
  }
</script>

<style lang="scss">
  /* 引入全局样式 */
  @import 'common/css/app.css';

  /*每个页面公共css */
  /* 引入remixicon图标库 */
  @import './emui/components/em-icon/iconfont/remixicon/remixicon.css';
</style>

