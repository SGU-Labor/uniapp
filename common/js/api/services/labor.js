import Api from "@/common/js/api";
import Dao from "@/common/js/dao";
import Util from "@/common/js/util";

function getWechatCode() {
  return new Promise((resolve, reject) => {
    uni.login({
      success: (response) => {
        if (response.code) {
          resolve(response.code);
        } else {
          reject(new Error("未获取到 uni.login 临时凭证"));
        }
      },
      fail: reject,
    });
  });
}

export default {
  // 获取劳动课列表
  getLaborList(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url: "/student/ldkxk_list?type=0",
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },

  // 报名接口
  signUp(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url: "/student/ldkxk_add?jx0404id=" + config.class_id,
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },

  // 取消报名接口
  signDown(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url: "/student/ldkqxxk?jx0404id=" + config.class_id,
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },

  // 通过经纬度签到、签退接口
  async checkWithLocation(config) {
    const response = await Api.sguRequest({
      method: "POST",
      url:
        "/student/ldkxsqd?" +
        "jx0404id=" +
        config.class_id +
        "&user=" +
        config.userId +
        "&longitude=" +
        config.longitude +
        "&latitude=" +
        config.latitude +
        "&qdsj=" +
        config.checkTime.format("YYYY-MM-DD HH:mm") +
        "&type=" +
        config.type,
      ...config,
    });

    return {
      Message: response["Msg"],
      isSuccess: response["Msg"] !== "未到上课地点，打卡失败！",
    };
  },

  // 华为云函数签到、签退接口
  async checkWithoutLocation(config) {
    const request = {
      path: "/labor/check",
      retryCount: 3,
      data: {
        token: uni.getStorageSync("token"),
        classId: config.class_id,
        userId: config.userId,
        checkTime: config.checkTime.format("YYYY-MM-DD HH:mm"),
        checkType: config.type,
      },
    };

    const cloudFunctionConfig = {
      function:
        "sgu-labor-ver" +
        uni.getSystemInfoSync()["appVersion"].replaceAll(".", ""),
      timeout: 60 * 1000,
      ...config,
    };

    let code;
    try {
      code = await getWechatCode();
    } catch (error) {
      return {
        Message:
          error?.message || error?.errMsg || "获取微信临时凭证失败，请重试",
        isSuccess: false,
      };
    }

    // 签名请求关闭封装层重试，失败后重新操作以获取新的微信 code。
    const signResponse = await Util.agcRequest({
      ...cloudFunctionConfig,
      data: {
        path: "/auth/sign",
        data: { verification: { method: "MP-WEIXIN", code }, request },
      },
      retryCount: 0,
      showLoading: false,
    });
    if (signResponse.code !== 200) {
      return {
        Message: signResponse.message || "获取系统凭证失败，请重试",
        isSuccess: false,
      };
    }
    if (!signResponse.data) {
      return {
        Message: "云函数未返回系统凭证，请重试",
        isSuccess: false,
      };
    }

    // 业务网络重试复用目标请求和凭证，不再获取或传递微信 code。
    const response = await Util.agcRequest({
      ...cloudFunctionConfig,
      data: { ...request, _codeValidation: signResponse.data },
      retryCount: 3,
    });

    return {
      Message: response["message"],
      isSuccess:
        response["code"] === 200 &&
        response["message"] !== "未到上课地点，打卡失败！",
    };
  },

  // 签到、签退接口
  async check(config) {
    // 提示加载中
    uni.showLoading({
      title: "数据加载中...",
      mask: true,
    });

    let location;

    try {
      location = await Dao.getLaborLocation(config.class_id);
    } catch (error) {
      console.error("获取劳动课地点失败，改用云函数签到退");
      console.error(error);
    }

    if (location) {
      try {
        const checkResult = await Api.checkWithLocation({
          longitude: location.longitude,
          latitude: location.latitude,
          ...config,
        });

        if (checkResult.isSuccess) {
          return checkResult;
        }
      } catch (error) {
        console.error("使用云数据库地点签到退失败，改用云函数");
        console.error(error);
      }
    }

    return await Api.checkWithoutLocation({
      ...config,
    });
  },

  // 获取劳动课报名列表
  getLaborDetails(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url: "/teacher/ldksq_qrxs_mxlist?jx0404id=" + config.class_id,
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },

  // 获取劳动课学时学分
  getCredit(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url: "/student/ldkxk_hdlist",
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },

  // 获取劳动课详细学时学分
  getDetailedCredits(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url:
          "/student/yxxs_mxlist?type=0&xs0101id=" +
          config.studentID +
          "&xnxq=" +
          config.XNXQ01ID,
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
    });
  },
};
