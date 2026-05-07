import Util from "@/common/js/util";
import Config from "@/common/js/config";
import Store from "@/store";
import stripJsonComments from "strip-json-comments";
import Api from "@/common/js/api";

export default {
  // 将字符串的布尔值转换成布尔类型
  parseObject(JsonObj) {
    for (const key in JsonObj) {
      if (typeof JsonObj[key] === "object") {
        // 如果值是对象，则递归调用函数
        Config.parseObject(JsonObj[key]);
      } else {
        if (JsonObj[key] == "true") {
          JsonObj[key] = true;
        } else if (JsonObj[key] == "false") {
          JsonObj[key] = false;
        }
      }
    }
    return JsonObj;
  },

  // 获取设置配置
  async getSettingConfig(config) {
    await Api.getRepoContents({
      owner: "ideloveyou",
      repo: "static",
      path: "SGU-Labor/setting/config",
      ...config,
    })
      .then((response) => {
        // 存储配置文件
        Store.commit(
          "setSettingConfig",
          Config.parseObject(JSON.parse(stripJsonComments(response))),
        );
        // 添加监听器监控新公告
        if (Store.state.settingConfig.enableNotice) {
          // 小程序启动后10s后查询一次通知
          setTimeout(() => {
            // 定时器前查询一遍
            Api.hasNewNotice({
              showLoading: false,
              showFailed: false,
            });
          }, 10000);
          setInterval(() => {
            // 某些定时器操作
            Api.hasNewNotice({
              showLoading: false,
              showFailed: false,
            });
          }, Store.state.settingConfig.noticeInterval);
        }
      })
      .catch((err) => {
        console.error("获取配置文件失败，使用默认配置文件");
      });
  },
};
