import Util from "@/common/js/util";
import Emuiutil from "@/emui/common/util/index.js";
import CryptoJS from "crypto-js";
import Store from "@/store";
import This from "./sguRequest.js";

export default {
  // token有效性校验
  async isTokenEffective() {
    // 获取token
    let token = uni.getStorageSync("token");

    // token为空，从未登录过
    if (!token) {
      console.info("未登录，跳转登录");

      // 跳转登录页面
      await new Promise((resolve, reject) => {
        Emuiutil.reLaunch({
          url: "/pages/login/login",
        });
      });
    }

    // 对token进行解码
    try {
      let tokenExpTime = CryptoJS.enc.Utf8.stringify(
        CryptoJS.enc.Base64.parse(token.match(/\.(\S*)\./)[1]),
      ).match(/exp\":(\S*),/)[1];
      if (tokenExpTime > new Date().getTime()) {
        return; // 过期时间大于当前时间，token未过期
      }
    } catch (e) {
      // 解码失败，token过期，继续执行代码
    }

    // token过期
    let accountInfo = await uni.getStorageSync("accountInfo");
    // token过期并且没有记住密码
    if (!accountInfo) {
      console.info("token过期，跳转登录");

      // 清除数据
      this.exitLogin();

      // 跳转登录页面
      await new Promise((resolve, reject) => {
        Emuiutil.reLaunch({
          url: "/pages/login/login",
          success: () => {
            setTimeout(() => {
              uni.showModal({
                title: "提示",
                content: "登录信息已过期，请重新登录",
              });
            }, 250);
          },
        });
      });
    } else {
      // token过期并且记住了密码
      // 重新调用登录方法，无感刷新token
      let res = await this.passwordLogin({
        username: accountInfo[0],
        password: accountInfo[1],
        showLoading: false,
      });
      // 尝试刷新token
      if (res.code != 1) {
        //用户名或密码错误
        console.info("用户名或密码错误，请重新登录");

        // 清除数据
        this.exitLogin();

        // 跳转登录页面
        await new Promise((resolve, reject) => {
          Emuiutil.reLaunch({
            url: "/pages/login/login",
            success: () => {
              setTimeout(() => {
                uni.showModal({
                  title: "提示",
                  content: "用户名或密码错误，请重新登录",
                });
              }, 250);
            },
          });
        });
      } else {
        // 存放token
        uni.setStorageSync("token", res.data.token);
      }
    }
  },

  // 韶关学院微课堂请求接口
  async sguRequest(config) {
    // 初始化请求url
    // H5端为解决跨域使用代理，无需加上域名
    // #ifdef H5
    config.url = "/bzb_njwhd" + config.url;
    // #endif

    // 除了H5端无需加上域名，其他端都需要
    // #ifndef H5
    config.url = "http://jwc.sgu.edu.cn:8001/bzb_njwhd" + config.url;
    // #endif

    // 不需要校验
    if (config.url.includes("/login")) {
      return await This.envRequest(config);
    }

    // 检查token是否过期，未过期继续请求，过期刷新token
    await uni.$api.isTokenEffective();

    // header添加token
    config.header = {
      ...config.header,
      token: uni.getStorageSync("token"),
    };

    // 验证通过，发送请求
    return await This.envRequest(config);
  },

  // 环境判断，发送对应请求
  async envRequest(config) {
    // H5支持http请求，直接发送即可
    // #ifdef H5
    return Util.commonRequest(config);
    // #endif

    // 微信端由于正式版不允许使用http，所以需要进行判断，是否使用apiFox的云端代理进行绕过
    // #ifdef MP-WEIXIN
    if (Store.state.settingConfig.isAudit) {
      // 审核环境
      return await Util.agentRequest(config);
    } else if (uni.getAccountInfoSync().miniProgram.envVersion === "develop") {
      // 开发版环境
      return await Util.commonRequest(config);
    } else {
      // 体验版环境、正式版环境以及无法确定环境
      return await Util.agentRequest(config);
    }
    // #endif
  },
};
