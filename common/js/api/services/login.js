import Api from "@/common/js/api";
import Util from "@/common/js/util";
import EmuiUtil from "@/emui/common/util/index.js";

export default {
  // 账号密码登录接口
  passwordLogin(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url: "/login?userNo=" + config.username + "&pwd=" + config.password,
        method: "GET",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },

  // 获取二维码key
  getQrloginKey(config) {
    return new Promise(function (resolve, reject) {
      Util.commonRequest({
        url: "https://login.work.weixin.qq.com/wwlogin/sso/login/?login_type=CorpApp&appid=wx17acc31323b811e0&redirect_uri=http://jwc.sgu.edu.cn:8001/bzb_njwhd/login/wechatcp&agentid=1000048",
        ...config,
      }).then((response) => {
        resolve(/key=([^"]*)"/.exec(response)[1]);
      });
    });
  },

  // 获取二维码状态
  getQrCodeStatus(config) {
    // 由于微信公众平台会检查Referer值，于是通过agentRequest来修改请求
    return new Promise(function (resolve, reject) {
      Util.agentRequest({
        url: "https://login.work.weixin.qq.com/wwlogin/monoApi/sso/login/getWebQrCodeStatus?lang=zh_CN&ajax=1&f=json",
        method: "POST",
        header: {
          Referer: "https://login.work.weixin.qq.com/",
        },
        data: '{"webKey":"' + config.key + '"}',
        ...config,
      }).then(async (response) => {
        if (response) {
          resolve(response.data);
        } else {
          // 睡眠1秒
          await EmuiUtil.threadSleep(1000);
          resolve(Api.getQrCodeStatus(config));
        }
      });
    });
  },

  // 二维码登录
  qrCodeLogin(config) {
    return new Promise(function (resolve, reject) {
      // 目前支持的代理方式只有httpie支持拦截重定向，直接使用该代理
      Api.sguRequest({
        url: "/login/wechatcp?code=" + config.code,
        method: "GET",
        requestAgent: "httpie",
        redirect: "manual",
        ...config,
      })
        .then(async (response) => {
          // 获取重定向url
          let redirectURL =
            (await response.header.location) ??
            (await response.header.Location);
          if (redirectURL.includes("link")) {
            resolve({
              isSuccess: false,
              Message: "该企业微信并未绑定微课程账号，请联系微课程相关人员解决",
            });
          }
          // 截取userType
          let userType = /userType=([^&]+)&/.exec(redirectURL)[1];
          if (userType == 2) {
            // 是学生
            // 截取token
            let token = /token=([^&]+)&userType/.exec(redirectURL)[1];
            // 保存token
            uni.setStorageSync("token", token);
            resolve({
              isSuccess: true,
            });
          } else {
            // 不是学生
            resolve({
              isSuccess: false,
              Message: "十分抱歉，小程序暂且只提供给学生使用",
            });
          }
        })
        .catch((error) => {
          // 出错
          resolve({
            isSuccess: false,
            Message: "出现不可预期的错误，请联系开发者",
          });
        });
    });
  },

  // 退出登录
  async exitLogin(config) {
    // 清除存储
    uni.removeStorageSync("token");
    uni.removeStorageSync("accountInfo");

    // 清除userInfo
    let userInfo = await this.getUserInfo();
    uni.removeStorageSync("userInfo");

    // 清除不必要存储的信息
    let completedLabor = uni.getStorageSync(
      "completedLabor:" + userInfo.studentID,
    );
    if (!JSON.stringify(completedLabor).includes("true")) {
      uni.removeStorageSync("completedLabor:" + userInfo.studentID);
    }
  },
};
