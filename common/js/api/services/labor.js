import dayjs from "dayjs";
import CryptoJs from "crypto-js";
import customParseFormat from "dayjs/plugin/customParseFormat";
dayjs.extend(customParseFormat);
import Api from "@/common/js/api";
import Util from "@/common/js/util";
import stripJsonComments from "strip-json-comments";

export default {
  // 获取劳动课列表
  getLaborList(config) {
    return new Promise(function (resolve, reject) {
      const uk = CryptoJs.enc.Utf8.parse("1234567812345678");
      const uv = CryptoJs.enc.Utf8.parse("1234567812345678");
      const day = dayjs().format("YYYY-MM-DD");
      const cid = CryptoJs.AES.encrypt(
        day + "P17WZYPM1vQAtaANtvfoYTY+OI8=" + day,
        uk,
        {
          iv: uv,
          mode: CryptoJs.mode.CBC,
          padding: CryptoJs.pad.Pkcs7,
        },
      ).toString();
      Api.sguRequest({
        url: "/student/ldkxk_list?type=0&fdsa=1&cid=" + cid,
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

  // 获取地点记录
  async hasHistoryLocation(config) {
    return new Promise(function (resolve, reject) {
      Api.getAsyncRepoContents({
        owner: "ideloveyou",
        repo: "static",
        path: "SGU-Labor/data/laborLocation",
        ...config,
      }).then((response) => {
        resolve(JSON.parse(stripJsonComments(response))[config.class_id]);
      });
    });
  },

  // 通过经纬度签到、签退接口
  async checkWithLocation(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        method: "POST",
        url:
          "/student/ldkxsqd?" +
          "jx0404id=" +
          config.class_id +
          "&longitude=" +
          config.longitude +
          "&latitude=" +
          config.latitude +
          "&qdsj=" +
          config.checkTime.format("YYYY-MM-DD+HH:mm") +
          "&type=" +
          config.type,
        ...config,
      }).then(async (response) => {
        // 更改了劳动课地点
        if (response.Msg == "未到上课地点，打卡失败！") {
          // 重新使用云函数获取地点
          let checkResult = await Api.checkWithoutLocation({
            showLoading: false,
            ...config,
          });
          resolve(checkResult);
        } else {
          // 统一响应体
          let result = {};
          result["Message"] =
            response.Msg +
            "\n经度：" +
            config.longitude +
            "\n纬度：" +
            config.latitude;
          result["isSuccess"] =
            response.Msg.includes("成功") || response.Msg.includes("记录")
              ? true
              : false;
          resolve(result);
        }
      });
    });
  },

  // 华为云函数签到、签退接口
  async checkWithoutLocation(config) {
    return new Promise(function (resolve, reject) {
      Util.agcRequest({
        function:
          "sgu-check-labor-ver" +
          uni.getSystemInfoSync()["appVersion"].replaceAll(".", ""),
        data: {
          token: uni.getStorageSync("token"),
          class_id: config.class_id,
          check_time: config.checkTime.format("YYYY-MM-DD+HH:mm"),
          check_type: config.type,
        },
        timeout: 1 * 60 * 1000,
        ...config,
      }).then((response) => {
        // 统一响应体
        let result = {};
        result["Message"] = response.msg;
        result["isSuccess"] =
          response.msg.includes("成功") || response.msg.includes("记录")
            ? true
            : false;
        resolve(result);
      });
    });
  },

  // 检查服务器是否接受签到（目前不知道判断条件，有时候在活动开始前可以签到、有时候不行）
  async checkServerStatus(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        method: "POST",
        url:
          "/student/ldkxsqd?" +
          "jx0404id=" +
          config.class_id +
          "&longitude=0" +
          "&latitude=0",
        ...config,
      }).then(async (response) => {
        // 统一响应体
        let result = {};
        result["Message"] =
          response.Msg == "error!服务器内部错误~"
            ? "微课程繁忙，请稍后重试"
            : response.Msg;
        result["isSuccess"] =
          response.Msg == "未到上课地点，打卡失败！" ? true : false;
        resolve(result);
      });
    });
  },

  // 签到、签退接口
  async check(config) {
    return new Promise(async function (resolve, reject) {
      // 提示加载中
      uni.showLoading({
        title: "数据加载中...",
        mask: true,
      });

      // 在开始之前检查一下服务器状态
      let serverStatus = await Api.checkServerStatus({
        class_id: config.class_id,
        ...config,
      });

      // 服务器状态异常
      if (!serverStatus.isSuccess) return resolve(serverStatus);

      // 判断是否被拉进缓冲流中（不再判断是否有人签到，有人签到但位置可能不在云函数支持范围，会导致流量盗刷)
      let [ifInBufferUserLabor, msg] = await Api.bufferUserLaborInfo({
        studentID: config.studentID,
        class_id: config.class_id,
        ...config,
      });

      // 如果在缓冲流中，进行限制
      if (ifInBufferUserLabor)
        return resolve({
          // 在缓冲流中，说明已经失败
          isSuccess: false,
          Message: msg,
        });

      // 可以签到、签退
      // 判断是否有历史地点
      let location = await Api.hasHistoryLocation({
        class_id: config.class_id,
        ...config,
      });

      //存放签到退结果
      let checkResult;

      if (location) {
        // 有记录，直接发送签到请求
        checkResult = await Api.checkWithLocation({
          longitude: location.longitude,
          latitude: location.latitude,
          ...config,
        });
      } else {
        // 没有记录，通过华为云函数发送请求
        checkResult = await Api.checkWithoutLocation({
          ...config,
        });
      }
      resolve(checkResult);
    });
  },

  // 获取学分学时接口
  getLaborInfo(config) {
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

  // 获取详细学分学时接口
  getLaborInfos(config) {
    return new Promise(function (resolve, reject) {
      Api.sguRequest({
        url:
          "/student/yxxs_mxlist?xs0101id=" +
          config.studentID +
          "&type=0&xnxq=" +
          config.time,
        method: "POST",
        ...config,
      }).then((response) => {
        resolve(response);
      });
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

  // 判断用户是否进入了缓冲流中
  async bufferUserLaborInfo(config) {
    return new Promise(async function (resolve, reject) {
      Api.getAsyncRepoContents({
        owner: "ideloveyou",
        repo: "static",
        path: "SGU-Labor/data/bufferUserLabor",
        ...config,
      }).then(async (response) => {
        // 查看是否有多人失败
        let bufferUserLabor = JSON.parse(stripJsonComments(response));

        // 过滤掉已经过期的
        bufferUserLabor = Object.fromEntries(
          Object.entries(bufferUserLabor).filter(([key, value]) => {
            return dayjs(value.createTime, "YYYY-MM-DD HH:mm:ss")
              .add(60, "minute")
              .isAfter(dayjs());
          }),
        );

        // 如果超过五人
        if (
          Object.keys(bufferUserLabor).filter((key) =>
            key.endsWith(config.class_id),
          ).length >= 5
        ) {
          return resolve([
            true,
            "缓冲信息：该劳动课有多人签到失败，请联系开课老师确认签到地点是否有误",
          ]);
        }

        // 是否在缓冲流
        let record = bufferUserLabor[`${config.studentID}-${config.class_id}`];

        return record
          ? resolve([true, record.msg])
          : resolve([false, "不在缓冲流中"]);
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
