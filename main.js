import Vue from 'vue'
import App from './App'
import Emui from './emui'
import Theme from './emui/common/theme'
import ThemeConfig from './theme/config'
import Store from './store'
import Util from './common/js/util'
import Api from './common/js/api'
import Config from './common/js/config'

Vue.config.productionTip = false

Vue.use(Emui) // 安装emui库
Vue.use(Theme, ThemeConfig) // 安装并使用主题配置

Vue.prototype.$store = Store
// 监听窗体变化
uni.onWindowResize(res => {
	Store.dispatch('updateSystemInfo')
})
uni.$api = Api
Vue.prototype.$switchTab = Util.switchTab

// 获取配置文件
Config.getSettingConfig({
	showLoading: false,
	showFailed: false
}).then(() => {
	// 添加监听器监控新公告
	if (Store.state.settingConfig.enableNotice) {
		setInterval(async () => {
			// 某些定时器操作
			await Api.hasNewNotice({
				showLoading: false,
				showFailed: false
			})
		}, Store.state.settingConfig.noticeInterval)
	}
})

// 添加切面功能
Vue.mixin(Util.aop)

App.mpType = 'app'

const app = new Vue({
	...App
})
app.$mount()