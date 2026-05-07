import Vue from "vue";
import App from "./App";
import Emui from "./emui";
import Theme from "./emui/common/theme";
import ThemeConfig from "./theme/config";
import Store from "./store";
import Util from "./common/js/util";
import Api from "./common/js/api";
import Dao from "./common/js/dao";

// 添加Storage环境区分
// #ifdef MP-WEIXIN
[
  "getStorage",
  "getStorageSync",
  "setStorage",
  "setStorageSync",
  "removeStorage",
  "removeStorageSync",
].forEach((funcName) => {
  let original = uni[funcName];
  uni[funcName] = (...args) => {
    args[0] =
      "[" + uni.getAccountInfoSync().miniProgram.envVersion + "] " + args[0];
    return original(...args);
  };
});
// #endif

Vue.config.productionTip = false;

Vue.use(Emui); // 安装emui库
Vue.use(Theme, ThemeConfig); // 安装并使用主题配置

// 开始监听数据库数据
// Dao.subscribeSnapshot((settings) => {
//   console.log("setting changed");
//   console.log(settings);
// }).catch((e) => {
//   console.error("start subscribeSnapshot failed");
//   console.error(e);
// });

Vue.prototype.$store = Store;
// 监听窗体变化
uni.onWindowResize((res) => {
  Store.dispatch("updateSystemInfo");
});
uni.$api = Api;
Vue.prototype.$switchTab = Util.switchTab;

// 添加切面功能
Vue.mixin(Util.aop);

App.mpType = "app";

const app = new Vue({
  ...App,
});
app.$mount();
