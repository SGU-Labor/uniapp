import Config from "@/common/js/config";
import This from "./apiFoxRequest.js";

export default {
  // 重试请求
  async retryRequest(config, retryCountIndex) {
    // 同步请求
    let res = await new Promise(function (resolve, reject) {
      config.header = {
        ...config.header,
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",
      };
      uni.request({
        url: "https://web-proxy.apifox.cn/api/v1/request",
        method: "POST",
        header: {
          "Api-U": config.url,
          "Api-H0": Object.entries(config.header)
            .map(([key, value]) => `${key}=${value}`)
            .join(", "),
          "Api-O0":
            "method=" +
            config.method +
            ", rejectUnauthorized=" +
            (config.sslVerify == undefined
              ? "false"
              : config.sslVerify.toString()) +
            ", followRedirect=" +
            (config.redirect == "manual" ? "false" : "true") +
            ", timeout=" +
            (config.timeout ?? Config.defaultTimeout),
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
      // apifox网络请求成功
      if (
        (res.header["api-o0"] &&
          res.header["api-o0"].match(/statusCode=(\d+)/)[1] < 400) ||
        (res.header["Api-O0"] &&
          res.header["Api-O0"].match(/statusCode=(\d+)/)[1] < 400)
      ) {
        // 处理响应头中的api-h0，这是真实请求的响应头
        if ("api-h0" in res.header || "Api-H0" in res.header) {
          const realHeader = ((str) => {
            const result = {};
            // 使用 matchAll 直接遍历所有匹配项，[, k, v] 直接解构出正则匹配的 key 和 value
            for (const [, k, v] of str.matchAll(
              /([A-Za-z0-9-]+)=([\s\S]*?)(?=(?:, [A-Za-z0-9-]+=)|$)/g,
            )) {
              // 如果 key 已存在，用 concat 自动转成数组拼接；如果不存在，直接赋值
              result[k] = result[k] ? [].concat(result[k], v) : v;
            }
            return result;
          })(decodeURIComponent(res.header["api-h0"] || res.header["Api-H0"]));
          res.header = { ...res.header, ...realHeader };
        }
        return res;
      }
    }

    // 失败进行重试
    if (retryCountIndex <= config.retryCount) {
      console.log("apifox网络请求失败，开始第" + retryCountIndex + "次重试");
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
      console.error("apiFox代理的网络请求均失败", config, res);
      throw new Error("apiFox代理的网络请求均失败");
    }
  },

  // 尽量不要直接使用该函数，请使用agentRequest
  // http->https请求，使用apifox的网络代理绕过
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
