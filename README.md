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
- 启动初始化与生日祝福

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

- HBuilderX（安装 uni-app 相关组件）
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

2. 使用 HBuilderX 打开项目目录。

3. 根据目标平台选择 HBuilderX 的“运行”菜单：
   - H5：运行到浏览器，默认开发端口为 `8088`。
   - 微信小程序：运行到微信开发者工具。
   - App：运行到 Android/iOS 模拟器或真机。

本项目暂未提供 npm 启动或构建脚本，请通过 HBuilderX 完成编译、调试和发行。

## 配置说明

- AGC 服务配置：`common/js/config/agcConfig/agcConfig.js`
- 请求超时与重试配置：`common/js/config/requestConfig/requestConfig.js`
- 应用及平台配置：`manifest.json`
- 页面路由配置：`pages.json`

如需部署自己的实例，请替换为自己的平台、云服务和接口配置。不要将账号密码、访问令牌或其他私密凭据提交到仓库。

## 代码格式

项目使用 Prettier 统一代码风格。修改后可按需执行：

```bash
npx prettier --write "**/*.{js,json,vue,nvue,css,scss,md}"
```

请避免格式化 `uni_modules` 中未修改的第三方源码，以免产生大量无关变更。

## 提交规范

提交信息采用 Conventional Commits 格式：

```text
<type>(<scope>): <message>
```

示例：

```text
feat(labor): 添加劳动课记录筛选
fix(login): 修复扫码登录状态未刷新
docs(readme): 完善项目开发说明
```

常用类型包括 `feat`、`fix`、`refactor`、`perf`、`style`、`docs`、`test`、`build` 和 `chore`。

## 使用说明

本项目为非官方工具，与韶关学院及相关平台不存在官方隶属关系。项目依赖的学校接口或云服务可能发生变化，使用前请自行确认功能可用性，并妥善保护个人账号及数据。因使用本项目产生的风险由使用者自行承担。
