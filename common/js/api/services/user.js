import Api from "@/common/js/api";

export default {
  // 获取用户信息
  getUserInfo(config) {
    return new Promise(function (resolve, reject) {
      // 获取userInfo
      let userInfo = uni.getStorageSync("userInfo");

      console.log("请求用户信息：" + (userInfo && !config?.unUseCache));

      // userInfo不为空，直接返回用户信息
      if (userInfo && !config?.unUseCache) {
        resolve(userInfo);
      } else {
        Api.sguRequest({
          url: "/student/my",
          method: "POST",
          ...config,
        }).then((response) => {
          // 请求成功存储用户信息
          if (response.code == 1) {
            uni.setStorageSync("userInfo", response.data[0]);
          }
          resolve(response.data[0]);
        });
      }
    });
  },
};
