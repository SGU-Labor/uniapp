import Util from "@/common/js/util";
import This from "@/common/js/api/services/gitee.js";
import he from "he";

export default {
  // 获取仓库文件内容
  async getRepoContents(config) {
    return new Promise(async function (resolve, reject) {
      await Util.commonRequest({
        url:
          "https://gitee.com/" +
          config.owner +
          "/" +
          config.repo +
          "/raw/main/" +
          config.path,
        dataType: "row",
        ...config,
      }).then(async (response) => {
        if (!response.includes("<!doctype html>")) {
          resolve(response);
        } else {
          console.error("gitee资源请求被雷池阻拦，走代理");
          await Util.agentRequest({
            method: "GET",
            url:
              "https://gitee.com/" +
              config.owner +
              "/" +
              config.repo +
              "/raw/main/" +
              config.path,
            dataType: "row",
            ...config,
          }).then((response) => {
            resolve(response);
          });
        }
      });
    });
  },

  // 获取强同步仓库文件内容（gitee在做权限变更，可能会过时)
  // 需要使用blob的接口来获取数据才能实时更新，raw走cdn有更新延迟
  async getAsyncRepoContents(config) {
    return new Promise(async function (resolve, reject) {
      // 对页面元素进行解码，避免走cdn
      await Util.agentRequest({
        method: "GET",
        url:
          "https://gitee.com/" +
          config.owner +
          "/" +
          config.repo +
          "/blob/main/" +
          config.path,
        header: {
          "User-Agent":
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
          "X-Requested-With": "XMLHttpRequest",
        },
        ...config,
      }).then(async (response) => {
        try {
          // 解析pre标签
          let str = /<pre class=.*?>(.*?)<\/pre>/s.exec(
            response.data.content,
          )[1];

          // 解析结果
          resolve(he.decode(str.replace(/<\/?[^>]+(>|$)/g, "")));
        } catch (e) {
          // 解码失败，走普通获取
          resolve(await This.getRepoContents(config));
        }
      });
    });
  },
};
