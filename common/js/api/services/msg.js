import Dao from "@/common/js/dao";
import EmuiUtil from "@/emui/common/util/index.js";
import CryptoJS from "crypto-js";

let noticeListenerHandler = null;
let noticeSubscribePromise = null;
let pendingNotice = null;
let noticePromptPromise = null;

function parseNotice(value) {
  return value ? JSON.parse(value) : [];
}

function stageNewNotice(notice) {
  if (!notice || notice.length === 0) {
    return false;
  }

  const newNoticeSHA256 = CryptoJS.SHA256(JSON.stringify(notice)).toString();
  const oldNoticeSHA256 = uni.getStorageSync("noticeSHA256");

  if (oldNoticeSHA256 === newNoticeSHA256) {
    pendingNotice = null;
    return false;
  }

  pendingNotice = {
    sha256: newNoticeSHA256,
  };
  return true;
}

function canShowNotice() {
  const pages = getCurrentPages();
  const route = pages[pages.length - 1]?.route;

  // 启动页会立即 reLaunch，在这里弹窗会被销毁。
  return Boolean(route && route !== "pages/init");
}

function showPendingNotice() {
  if (!canShowNotice() || !pendingNotice) {
    return Promise.resolve(false);
  }

  if (noticePromptPromise) {
    return noticePromptPromise;
  }

  const currentNotice = pendingNotice;
  noticePromptPromise = new Promise((resolve) => {
    uni.showModal({
      title: "有新公告",
      content: "点击确认查看新通知",
      success(res) {
        // 只有用户真正看到并操作弹窗后才标记，避免页面切换销毁弹窗后丢失提示。
        uni.setStorageSync("noticeSHA256", currentNotice.sha256);
        if (pendingNotice?.sha256 === currentNotice.sha256) {
          pendingNotice = null;
        }

        if (res.confirm) {
          // #ifdef MP-WEIXIN
          wx.vibrateShort({
            type: "medium",
          });
          // #endif

          EmuiUtil.navigateTo("/pages/index/tabs/my/notice/notice");
        }

        resolve(res.confirm);
      },
      fail(error) {
        console.error("展示公告弹窗失败");
        console.error(error);
        resolve(false);
      },
    });
  }).finally(() => {
    noticePromptPromise = null;
  });

  return noticePromptPromise;
}

async function handleNoticeChange(value) {
  try {
    stageNewNotice(parseNotice(value));
    await showPendingNotice();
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

async function startNotice() {
  try {
    await subscribeNotice();
  } catch (error) {
    handleNoticeSubscriptionError(error);
  }

  return showPendingNotice();
}

export default {
  getNotice,
  subscribeNotice,
  showPendingNotice,
  startNotice,
};
