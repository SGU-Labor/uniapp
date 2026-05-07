import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

const store = new Vuex.Store({
  state: {
    systemInfo: uni.getSystemInfoSync(),
    currentTabName: "",
    // 默认开启的配置
    settingConfig: {
      info: {
        // 显示学号
        showStudentID: "true",
        // 显示年级
        showInGrade: "true",
        // 显示学院
        showAcademy: "true",
        // 显示班级
        showClassName: "true",
      },
      enableAd: "true",
      enableCheckIn: true,
      enableCheckOut: true,
      enableNotice: false,
      requestAgent: "auto",
      connectCheckUrl: "http://www.baidu.com",
      isAudit: true,
      campusNetOpenRange: "06:30~23:59",
    },
  },
  actions: {
    updateSystemInfo({ state }) {
      let systemInfo = uni.getSystemInfoSync();
      // // iOS微信浏览器屏幕旋转uni.getSystemInfoSync()获取异常，windowWidth不符合预期，所以重载页面，以保证使用了systemInfo的页面显示正常
      // // #ifdef H5
      // // 安卓输入时键盘会上推，导致尺寸发生变化，在微信H5端会触发刷新，暂时弃用
      // var ua = navigator.userAgent.toLowerCase()
      // var isWXWork = ua.match(/wxwork/i) == 'wxwork'
      // var isWeixin = !isWXWork && ua.match(/micromessenger/i) == 'micromessenger'
      // if (isWeixin && state.systemInfo.windowHeight != systemInfo.windowHeight) {
      //   setTimeout(() => {
      //     window.location.reload()
      //   }, 250)
      //   return
      // }
      // // #endif
      uni.showToast({
        icon: "none",
        title: `w:${systemInfo.windowWidth},h:${systemInfo.windowHeight}`,
      });
      state.systemInfo = systemInfo;
    },
    switchTab({ state }, tabName) {
      state.currentTabName = tabName;
    },
  },
  mutations: {
    setSettingConfig(state, newObj) {
      state.settingConfig = newObj;
    },
  },
  getters: {},
});

export default store;
