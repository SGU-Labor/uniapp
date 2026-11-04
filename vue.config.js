const path = require("path");

const isWeixinMiniProgram = process.env.UNI_PLATFORM === "mp-weixin";

module.exports = {
  configureWebpack: {
    resolve: {
      alias: isWeixinMiniProgram
        ? {
            // AGConnect 包内部会再次引用 network 包根入口。
            // 微信小程序必须使用 wx.request 实现，避免打包依赖 FormData 的浏览器版 Axios。
            "@hw-agconnect/network$": path.resolve(
              __dirname,
              "node_modules/@hw-agconnect/network/dist/index.wx.js",
            ),
          }
        : {},
    },
  },
};
