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
function oneParamFunction(assignFunction) {
	return (k) => {
		return assignFunction('[' + uni.getAccountInfoSync().miniProgram.envVersion + '] ' + k)
	}
}

function twoParamFunction(assignFunction) {
	return (k, v) => {
		return assignFunction('[' + uni.getAccountInfoSync().miniProgram.envVersion + '] ' + k, v)
	}
}

uni.getStorage = oneParamFunction(uni.getStorage)
uni.getStorageSync = oneParamFunction(uni.getStorageSync)
uni.removeStorage = oneParamFunction(uni.removeStorage)
uni.removeStorageSync = oneParamFunction(uni.removeStorageSync)
uni.setStorage = twoParamFunction(uni.setStorage)
uni.setStorageSync = twoParamFunction(uni.setStorageSync)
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