import Store from "@/store";

function getCurrentPageRoute() {
  const pages = getCurrentPages();
  return pages[pages.length - 1]?.route;
}

module.exports.aop = {
  data() {
    return {
      headHeight: undefined,
    };
  },
  onReady() {
    const route = getCurrentPageRoute();

    // 启动页会立即跳转，只缓存公告，不允许在这里展示。
    if (!route || route === "pages/init") {
      return;
    }

    // 首页需要等公告弹窗结束后再决定是否展示插屏广告，由页面自己串行处理。
    if (route === "pages/index/index") {
      return;
    }

    uni.$api.startNotice().catch((error) => {
      console.error(`页面启动公告失败: ${route}`);
      console.error(error);
    });
  },
  //分享功能
  onShareAppMessage(res) {
    // 发送给朋友
    var pages = getCurrentPages();
    var curPage = pages[pages.length - 1];
    return {
      title: Store.state.settingConfig.shareMessage || "韶院劳助",
      path: "/pages/init?redirect=/" + curPage.route,
      imageUrl:
        "https://cdn.rabig.cn/public/sgu-labor/static/images/logo/share.png",
    };
  },
  computed: {
    //重新计算高度
    getHeadHeight() {
      // 设置header的高度
      uni
        .createSelectorQuery()
        .in(this)
        .select(".header")
        .boundingClientRect((rect) => {
          this.headHeight = rect ? rect.height : undefined;
        })
        .exec();
    },
  },
};
