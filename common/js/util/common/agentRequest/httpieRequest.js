import Config from "@/common/js/config";
import This from "./httpieRequest.js";

export default {
  // 重试请求
  async retryRequest(config, retryCountIndex) {
    // 同步请求
    let res = await new Promise(function (resolve, reject) {
      uni.request({
        url: "https://httpie.io/app/api/proxy",
        method: "POST",
        header: {
          "X-Pie-Req-Meta-Url": config.url,
          "X-Pie-Req-Meta-Method": config.method,
          "X-Pie-Req-Meta-Ssl-Verify":
            config.sslVerify == undefined
              ? "true"
              : config.sslVerify.toString(),
          "X-Pie-Req-Meta-Follow-Redirects":
            config.redirect == "manual" ? "false" : "true",
          ...(config.header &&
            Object.keys(config.header).reduce(
              (acc, key) => ({
                ...acc,
                ["X-Pie-Req-Header-" + key]: config.header[key],
              }),
              {},
            )),
        },
        data: config.data,
        dataType: config.dataType,
        timeout: config.timeout ?? Config.defaultTimeout,

        complete(res) {
          resolve(res);
        },
      });
    });

    if (res.errMsg.includes("ok")) {
      // httpie网络请求成功
      if (res.statusCode == 200) {
        return res;
      }
    }

    // 失败进行重试
    if (retryCountIndex <= config.retryCount && config.retryCount != 1) {
      console.log("httpie网络请求失败，开始第" + retryCountIndex + "次重试");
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
      console.error("httpie代理的网络请求均失败", config, res);
      throw new Error("httpie代理的网络请求均失败");
    }
  },

  // 尽量不要直接使用该函数，请使用agentRequest
  // http->https请求，使用httpie的网络代理绕过(支持拦截重定向)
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
