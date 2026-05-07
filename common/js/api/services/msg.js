import Util from "@/common/js/util";
import Api from "@/common/js/api";
import EmuiUtil from "@/emui/common/util/index.js";
import CryptoJS from "crypto-js";
import stripJsonComments from "strip-json-comments";

export default {
  // 获取通知说明
  getNotice(config) {
    return new Promise(function (resolve, reject) {
      Api.getRepoContents({
        owner: "ideloveyou",
        repo: "static",
        path: "SGU-Labor/msg/notice",
        ...config,
      }).then((response) => {
        // 解析成json对象，去除注释
        resolve(JSON.parse(stripJsonComments(response)));
      });
    });
  },

  // 获取隐私政策
  getPrivacy(config) {
    return new Promise(function (resolve, reject) {
      Api.getRepoContents({
        owner: "ideloveyou",
        repo: "static",
        path: "SGU-Labor/msg/privacy",
        ...config,
      }).then((response) => {
        // 解析成json对象，去除注释
        resolve(JSON.parse(stripJsonComments(response)));
      });
    });
  },

  // 获取关于我们
  getAbout(config) {
    return new Promise(function (resolve, reject) {
      Api.getRepoContents({
        owner: "ideloveyou",
        repo: "static",
        path: "SGU-Labor/msg/about",
        ...config,
      }).then((response) => {
        // 解析成json对象，去除注释
        resolve(JSON.parse(stripJsonComments(response)));
      });
    });
  },

  // 获取打赏页信息
  getSponsor(config) {
    return new Promise(function (resolve, reject) {
      Api.getRepoContents({
        owner: "ideloveyou",
        repo: "static",
        path: "SGU-Labor/msg/sponsor",
        ...config,
      }).then((response) => {
        // 解析成json对象，去除注释
        resolve(JSON.parse(stripJsonComments(response)));
      });
    });
  },

  // 是否有新的通知说明
  async hasNewNotice(config) {
    // 获取公告
    let result = await this.getNotice(config);

    // 获取失败
    if (!result) {
      return;
    }

    // 编码新noticeSHA256值
    let newNoticeSHA256 = CryptoJS.SHA256(JSON.stringify(result)).toString();

    // 获取旧noticeSHA256值
    let oldNoticeSHA256 = uni.getStorageSync("noticeSHA256");

    // 判断新旧noticeSHA256值是否不同
    if (oldNoticeSHA256 !== newNoticeSHA256) {
      // 有新公告
      // 存储新的noticeSHA256值
      uni.setStorageSync("noticeSHA256", newNoticeSHA256);
      // 显示模态弹窗
      uni.showModal({
        title: "有新公告",
        content: "点击确认查看新通知",
        success: function (res) {
          if (res.confirm) {
            // 仅在微信小程序中使用wx调用震动api
            // #ifdef MP-WEIXIN
            wx.vibrateShort({
              type: "medium",
            });
            // #endif

            EmuiUtil.navigateTo("/pages/index/tabs/my/notice/notice");
          }
        },
      });
    }
  },
};
