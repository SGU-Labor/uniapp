# SGU-Labor

SGU-Labor 是一款基于 uni-app 开发的韶关学院劳动课助手，提供劳动课信息查询、签到签退、历史记录和个人信息管理等功能。

项目使用 Vue 2 与 nvue 构建，目前主要面向 H5、微信小程序和 App。仓库中的其他小程序平台配置仅为基础配置，实际兼容性请以测试结果为准。

## 主要功能

- 账号密码及企业微信扫码登录
- 劳动课列表、课程详情与状态展示
- 劳动课签到、签退及本地状态记录
- 历史记录查询与学期统计
- 个人信息、公告和版本动态展示
- 深色与浅色主题适配
- 云数据库配置及版本变更监听

## 技术栈

- [uni-app](https://uniapp.dcloud.net.cn/) / Vue 2 / nvue
- Huawei AppGallery Connect 云数据库与云函数
- Vuex 全局状态管理
- dayjs
- 自定义 EMUI 组件与主题系统

## 项目结构

```text
.
├── common/              # API、配置、数据模型和通用工具
├── components/          # 业务组件
├── emui/                # 自定义基础组件与主题能力
├── pages/               # 页面与页面级业务逻辑
├── store/               # 全局状态管理
├── theme/               # 深色、浅色主题配置
├── uni_modules/         # uni-app 插件模块
├── App.vue              # 应用生命周期入口
├── main.js              # Vue 初始化入口
├── manifest.json        # 应用与平台配置
└── pages.json           # 页面路由和全局样式配置
```

## 开发环境

建议准备以下工具：

- WebStorm（安装 Uniapp Tool 插件，推荐）/ HBuilderX（安装 uni-app 相关组件）
- Node.js 当前维护中的 LTS 版本
- npm
- 微信开发者工具（运行微信小程序时需要）

## 安装与运行

1. 克隆仓库并安装依赖：

   ```bash
   git clone https://github.com/SGU-Labor/uniapp.git
   cd uniapp
   npm install
   ```

2. 使用 WebStorm 打开项目目录

3. 右上角编辑配置 - 添加 UniApp - 运行微信小程序

本项目未改造成CLI项目，暂未提供 npm 启动或构建脚本；请通过 WebStorm / HBuilderX 完成编译、调试和发行。

## 配置说明

- AGC 服务配置：`common/js/config/agcConfig/agcConfig.js`
- 请求超时与重试配置：`common/js/config/requestConfig/requestConfig.js`
- 应用及平台配置：`manifest.json`
- 页面路由配置：`pages.json`

如需部署自己的实例，请替换为自己的平台、云服务和接口配置。不要将账号密码、访问令牌或其他私密凭据提交到仓库。

## 云函数签到协议

云函数签到使用 `path`、`retryCount`、`data` 分离的请求格式，需配合新版云函数使用：

1. 调用 `uni.login` 获取新的微信 code，再调用 `/auth/sign`，将 `{ method: "MP-WEIXIN", code }` 放入 `data.verification`，完整的 `/labor/check` 目标请求放入 `data.request`。
2. 将签名响应的 `data` 原样放入目标请求的 `_codeValidation`，再调用 `/labor/check`。业务数据放在 `data` 中，不传递微信 code。
3. 业务网络重试复用同一份目标请求和凭证；目标 `path`、`data` 和固定 `retryCount` 保持一致。签名请求关闭封装层重试，失败后重新发起签到操作以获取新的 code。

获取签名失败或业务响应码不是 `200` 时，不作为签到成功处理。

## 提交前检查

项目将 Git Hook 保存在 `.githooks` 目录。执行 `npm install` 或 `npm ci` 时，npm 的 `prepare` 脚本会自动将当前仓库的 `core.hooksPath` 设置为 `.githooks`。如果安装依赖时使用了 `--ignore-scripts`，可手动执行：

```bash
npm run prepare
```

提交时，`pre-commit` 会执行 `npm run check`，检查失败时拒绝提交。Hook 不会修改或自动暂存文件；如果同一文件同时存在已暂存和未暂存的修改，Hook 也会拒绝提交，避免检查内容与实际提交内容不一致。请手动执行 `npm run fix`，检查并重新暂存修复后再次提交。

`commit-msg` 会校验提交标题是否符合 Conventional Commits 格式：

```text
<type>(<scope>)!: <message>
```

`scope` 必填，破坏性标记 `!` 可选。可用的 `type` 如下：

```text
feat | fix | refactor | perf | style | docs | test | build | chore | ci | revert
```

Git 自动生成的 merge、revert、fixup、squash 和 amend 提交信息会按原格式放行。

## 免责说明

本项目为非官方工具，与韶关学院及相关平台不存在官方隶属关系。项目依赖的学校接口或云服务可能发生变化，使用前请自行确认功能可用性，并妥善保护个人账号及数据。因使用本项目产生的风险由使用者自行承担。
