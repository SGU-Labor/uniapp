import Config from "@/common/js/config";
import This from "./request.js";

export default {
  // 重试请求
  async retryRequest(config, retryCountIndex) {
    // 同步请求
    let res = await new Promise(function (resolve, reject) {
      wx.request({
        url: config.url,
        method: config.method,
        header: config.header,
        data: config.data,
        redirect: config.redirect,
        timeout: config.timeout ?? Config.defaultTimeout,
        dataType: config.dataType,

        complete(res) {
          resolve(res);
        },
      });
    });

    if (res.errMsg.includes("ok")) {
      return res;
    }

    // 失败进行重试
    if (retryCountIndex <= config.retryCount && config.retryCount != 1) {
      console.log("网络请求失败，开始第" + retryCountIndex + "次重试");
      return await This.retryRequest(config, retryCountIndex + 1);
    } else {
      // 重试超过次数，抛出错误
      if (config.showFailed == undefined || config.showFailed) {
        uni.hideLoading();
        uni.showModal({
          content: "请求失败，请检查网络，稍后重试",
          showCancel: false,
        });
      }
      console.error("所有网络请求均失败", config, res);
      throw new Error("所有网络请求均失败");
    }
  },

  // 通用底层请求
  async request(config) {
    // 提示加载中
    if (config.showLoading == undefined || config.showLoading) {
      uni.showLoading({
        title: "数据加载中...",
        mask: true,
      });
    }

    // 初始化重试次数
    config.retryCount = config.retryCount ?? Config.defaultRetryCount;

    let retryCountIndex = 1;

    let res = await This.retryRequest(config, retryCountIndex);

    // 关闭提示
    if (config.showLoading == undefined || config.showLoading) {
      uni.hideLoading();
    }

    return res;
  },
};
