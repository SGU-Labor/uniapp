import Store from "@/store";
import AgentRequest from "@/common/js/util/common/agentRequest";
import Config from "@/common/js/config";
import This from "./agentRequest.js";

export default {
  // 检查第三方代理连通性
  async checkAgentRequest(config) {
    // 提示加载中
    if (config.showLoading == undefined || config.showLoading) {
      // 提示加载中
      uni.showLoading({
        title: "数据加载中...",
        mask: true,
      });
    }

    for (let agent in AgentRequest) {
      console.log(agent);
      let res = await AgentRequest[agent]({
        url: Store.state.settingConfig.connectCheckUrl,
        method: "GET",
        // 已自定义处理showLoading
        showLoading: false,
        // 已自定义处理showFailed
        showFailed: false,
        timeout: 3000,
        retryCount: 0,
      }).catch((e) => {});
      if (res != undefined) {
        return agent;
      }
    }

    return new Promise((resolve, reject) => {
      uni.hideLoading();
      uni.showModal({
        content: "检测第三方代理连通性均失败，尝试使用默认代理",
        showCancel: false,
        success: async function (res) {
          // 都失败尝试使用apifox
          resolve("apifox");
        },
      });
    });
  },

  // 返回代理请求
  async agentRequest(config) {
    // 如果全局为自动获取，初始化全局代理
    if (Store.state.settingConfig.requestAgent == "auto") {
      Store.state.settingConfig.requestAgent =
        await This.checkAgentRequest(config);
    }

    // 获取响应
    let response;

    // 如果指定请求代理
    if (config.requestAgent != undefined) {
      response = await AgentRequest[config.requestAgent](config);
    } else {
      // 没有指定请求代理，使用全局代理
      response =
        await AgentRequest[Store.state.settingConfig.requestAgent](config);
    }

    // 代理请求，过滤请求详细信息，只取响应体
    return response.data ? response.data : response;
  },
};
