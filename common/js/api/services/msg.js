import Dao from "@/common/js/dao";
import EmuiUtil from "@/emui/common/util/index.js";
import CryptoJS from "crypto-js";
import stripJsonComments from "strip-json-comments";

let noticeListenerHandler = null;
let noticeSubscribePromise = null;

function parseNotice(value) {
  return value ? JSON.parse(stripJsonComments(value)) : [];
}

function showNewNotice(notice) {
  if (!notice || notice.length === 0) {
    return;
  }

  const newNoticeSHA256 = CryptoJS.SHA256(JSON.stringify(notice)).toString();
  const oldNoticeSHA256 = uni.getStorageSync("noticeSHA256");

  if (oldNoticeSHA256 === newNoticeSHA256) {
    return;
  }

  uni.setStorageSync("noticeSHA256", newNoticeSHA256);
  uni.showModal({
    title: "有新公告",
    content: "点击确认查看新通知",
    success(res) {
      if (res.confirm) {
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

function handleNoticeChange(value) {
  try {
    showNewNotice(parseNotice(value));
  } catch (error) {
    console.error("解析公告数据失败");
    console.error(error);
  }
}

function handleNoticeSubscriptionError(error) {
  console.error("监听公告数据失败");
  console.error(error);
}

async function getNotice() {
  return parseNotice(await Dao.getConfigValue("notice"));
}

async function subscribeNotice() {
  if (noticeListenerHandler) {
    return noticeListenerHandler;
  }

  if (noticeSubscribePromise) {
    return noticeSubscribePromise;
  }

  noticeSubscribePromise = Dao.subscribeConfigValue(
    "notice",
    handleNoticeChange,
    handleNoticeSubscriptionError,
  );

  try {
    noticeListenerHandler = await noticeSubscribePromise;
    return noticeListenerHandler;
  } finally {
    noticeSubscribePromise = null;
  }
}

export default {
  getNotice,
  subscribeNotice,
};
