import Store from "@/store";

module.exports.aop = {
  data() {
    return {
      headHeight: undefined,
    };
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
        "https://agc-storage-drcn.platform.dbankcloud.cn/v0/sgu-labor-lantc/public/static/images/logo/share.png",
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
