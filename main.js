import Vue from 'vue'
import App from './App'
import Emui from './emui'
import Theme from './emui/common/theme'
import ThemeConfig from './theme/config'
import Store from './store'
import Util from './common/js/util'
import Api from './common/js/api'

// 添加环境区分
// #ifdef MP-WEIXIN
function envStorageFunction(assignFunction) {
	return (...args) => {
		args[0] = '[' + uni.getAccountInfoSync().miniProgram.envVersion + '] ' + args[0]
		return assignFunction(...args)
	}
}

[
	'getStorage',
	'getStorageSync',
	'removeStorage',
	'removeStorageSync',
	'setStorage',
	'setStorageSync'
].forEach(funcName => {
	uni[funcName] = envStorageFunction(uni[funcName])
})
// #endif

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

// 添加切面功能
Vue.mixin(Util.aop)

App.mpType = 'app'

const app = new Vue({
	...App
})
app.$mount()