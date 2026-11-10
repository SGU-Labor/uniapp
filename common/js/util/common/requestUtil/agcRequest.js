import Config from "@/common/js/config";
import Agconnect from "@hw-agconnect/api";
import This from "./agcRequest.js";
const { AGCFunctionException } = require("@hw-agconnect/function");
const { AGCError } = require("@hw-agconnect/instance");

export default {
  // 重试请求
  async retryRequest(config, retryCountIndex) {
    // 设置请求方法名
    let functionCallable = Agconnect.function().wrap(config.function);

    // 设置超时时间
    functionCallable.timeout = config.timeout ?? Config.defaultTimeout;

    let res;
    let requestFailed = false;

    try {
      // 每次尝试前可重新生成请求数据。
      const data = config.createData ? await config.createData() : config.data;
      res = await functionCallable.call(data);
    } catch (err) {
      requestFailed = true;
      res = err;
    }

    if (
      !requestFailed &&
      !(res instanceof AGCFunctionException || res instanceof AGCError)
    ) {
      // 请求成功
      return res;
    }

    // 失败进行重试
    if (retryCountIndex <= config.retryCount) {
      console.log("云函数请求失败，开始第" + retryCountIndex + "次重试");
      return await This.retryRequest(config, retryCountIndex + 1);
    } else {
      // 重试超过次数，抛出错误
      if (config.showFailed == undefined || config.showFailed) {
        uni.hideLoading();
        uni.showModal({
          content: "云函数调用失败，请稍后重试",
          showCancel: false,
        });
      }
      console.error("所有云函数请求均失败", config, res);
      throw new Error("所有云函数请求均失败");
    }
  },

  // 通用底层请求
  async agcRequest(config) {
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

    return res.responseBody ? res.responseBody : res;
  },
};
