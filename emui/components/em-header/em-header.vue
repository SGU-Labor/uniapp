<template>
  <view
    class="em-header-wrap"
    :style="[{ 'box-shadow': styles.wrap['box-shadow'] }]"
  >
    <view
      class="em-header-bg-wrap"
      :style="[{ opacity: styles.wrap['opacity'] }]"
    >
      <view
        class="em-header-bg"
        :style="[{ 'background-color': styles.wrap['background-color'] }]"
      ></view>
    </view>

    <view
      class="em-header"
      :style="[
        {
          'padding-top': styles.wrap['padding-top'],
          'padding-bottom': styles.wrap['padding-bottom'],
        },
      ]"
    >
      <view class="em-header-content" :style="[styles.content]">
        <text class="em-header-title" :style="[styles.title]">{{ title }}</text>
        <!-- 返回按钮 -->
        <view
          class="em-header-left"
          v-if="showBackButton == true"
          @click="clickBtn()"
        >
          <view
            class="em-header-btn em-header-left-btn"
            :style="{ 'background-color': '#F76842' }"
          >
            <em-icon name="arrow-left-s" color="#FFFFFF"></em-icon>
          </view>
        </view>
      </view>
    </view>

    <!-- 三个选择框 -->
    <view
      v-if="showFilterButton == true"
      :style="[
        { height: '80px', 'justify-content': 'center' },
        { 'margin-top': '10px' },
      ]"
    >
      <view class="tab-index-head">
        <view
          class="tab-item"
          v-for="(item, index) in localTabList"
          :key="index"
          @click="tabClick(index)"
          :style="{
            'background-color': item.isSelect
              ? styles.tabSelectOut
              : styles.tabNoSelectOut,
            'box-shadow': item.isSelect ? styles.tabSelectShadow : '',
          }"
        >
          <em-icon
            :style="{
              'font-size': '20px',
              color: item.isSelect ? styles.tabSelectIn : styles.tabNoSelectIn,
            }"
            :name="item.iconName"
            :unicode="item.iconUnicode"
          ></em-icon>
          <text
            :style="{
              'font-size': '15px',
              color: item.isSelect ? styles.tabSelectIn : styles.tabNoSelectIn,
            }"
            >{{ item.tabname }}</text
          >
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapGetters } from "vuex";
let app = {};
// #ifdef MP-WEIXIN
app = getApp({
  allowDefault: true,
}).$vm;
// #endif
// #ifndef MP-WEIXIN
app = getApp({
  allowDefault: true,
});
// #endif
const systemInfo = (function getSystemInfo() {
  let systemInfo = uni.getSystemInfoSync();

  let headerStyle = {};
  headerStyle.height = 36;
  headerStyle.paddingTop = 16;
  headerStyle.paddingBottom = 16;
  // #ifdef APP-PLUS
  headerStyle.paddingTop = systemInfo.statusBarHeight
    ? systemInfo.statusBarHeight + 4
    : headerStyle.paddingTop;
  // #endif
  // #ifdef MP-WEIXIN
  var menuButtonBoundingClientRect = uni.getMenuButtonBoundingClientRect();
  headerStyle.height = menuButtonBoundingClientRect.height;
  headerStyle.paddingTop = menuButtonBoundingClientRect.top;
  // #endif
  systemInfo.headerStyle = headerStyle;

  return systemInfo;
})();

export default {
  name: "em-header",
  props: {
    showFilterButton: Boolean,
    showBackButton: Boolean,
    title: String,
    tabList: {
      type: Array,
      default: () => [
        {
          tabname: "全部",
          index: -1,
          iconName: "remixicon",
          iconUnicode: "\ued9e",
          isSelect: true,
        },
        {
          tabname: "未报名",
          index: 0,
          iconName: "remixicon",
          iconUnicode: "\ueaf5",
          isSelect: false,
        },
        {
          tabname: "已报名",
          index: 1,
          iconName: "remixicon",
          iconUnicode: "\uEB23",
          isSelect: false,
        },
      ],
    },
  },
  data() {
    return {
      localTabList: [], // 新增：内部管理的 tabList 副本
      styles: {
        wrap: {
          "background-color": "rgba(0,0,0,0)", // old:先暂时不给初始值，因为在微信小程序端会触发背景色过渡效果，new:不给值在微信小程序没有默认值会无法切换主题，所以给个透明值
          opacity: "1",
          "box-shadow": "0 0 4px #E0E0E0",
          "padding-top": `${systemInfo.headerStyle.paddingTop}px`,
          "padding-bottom": `${systemInfo.headerStyle.paddingBottom}px`,
        },
        content: {
          height: `${systemInfo.headerStyle.height}px`,
        },
        title: {
          color: "#292929",
          opacity: "1",
        },
        /* 筛选按钮被选中外框颜色 */
        tabSelectOut: "rgba(0,0,0,0)",
        /* 筛选按钮被选中内部颜色 */
        tabSelectIn: "rgba(0,0,0,0)",
        /* 筛选按钮没被选中外框颜色 */
        tabNoSelectOut: "rgba(0,0,0,0)",
        /* 筛选按钮没被选中内部颜色 */
        tabNoSelectIn: "rgba(0,0,0,0)",
        /* 筛选按钮被选中阴影部分颜色 */
        tabSelectShadow: "rgba(0,0,0,0)",
      },
    };
  },
  computed: {
    headerStyles() {
      this.$data.styles.wrap["background-color"] = app.$getThemeStyle([
        "bg-color-1",
      ])["background-color"];
      this.$data.styles.wrap["box-shadow"] = app.$getThemeStyle(["shadow-1"])[
        "box-shadow"
      ];
      this.$data.styles.title = app.$getThemeStyle(["color-1"]);
    },
    // 监听主题变化，改写data值
    changeStyles() {
      // 筛选按钮被选中外框颜色
      this.$data.styles.tabSelectOut = app.$getThemeStyle([
        "frame-isSelect-out",
      ]).background;
      // 筛选按钮被选中内部颜色
      this.$data.styles.tabSelectIn = app.$getThemeStyle([
        "frame-isSelect-in",
      ]).background;
      // 筛选按钮没被选中外框颜色
      this.$data.styles.tabNoSelectOut = app.$getThemeStyle([
        "frame-isNoSelect-out",
      ]).background;
      // 筛选按钮没被选中内部颜色
      this.$data.styles.tabNoSelectIn = app.$getThemeStyle([
        "frame-isNoSelect-in",
      ]).background;
      // 筛选按钮被选中阴影部分颜色
      this.$data.styles.tabSelectShadow = app.$getThemeStyle([
        "frame-isSelect-shadow",
      ]).shadow;
    },
  },
  emit: ["tabChange"],
  mounted() {
    // 初始化本地 tabList 副本
    this.initLocalTabList();
  },
  watch: {
    // 监听 props tabList 变化，同步到本地副本
    tabList: {
      handler(newVal) {
        this.initLocalTabList();
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    initLocalTabList() {
      // 深拷贝 props tabList 到本地数据
      this.localTabList = JSON.parse(JSON.stringify(this.tabList));
    },
    clickBtn() {
      // 仅在微信小程序中使用wx调用震动api
      // #ifdef MP-WEIXIN
      wx.vibrateShort({
        type: "medium",
      });
      // #endif
      app.$navigateBack();
    },
    tabClick(index) {
      // 按钮切换颜色
      // 这里需要传递实际的 item.index 而不是数组索引
      const actualIndex = this.localTabList[index].index;
      this.$emit("tabChange", actualIndex);

      this.localTabList.forEach((item) => {
        if (item.index == actualIndex) {
          item.isSelect = true;
        } else {
          item.isSelect = false;
        }
      });
    },
  },
};
</script>

<style lang="scss">
.em-header-wrap {
  position: relative;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom-left-radius: 28px;
  border-bottom-right-radius: 28px;
  /* 当前元素为overflow: hidden;时在iOS上，外层或同级元素如果是overflow: scroll;切换页面再回到页面，未显示的滚动区域的内容或暂时被高层的内容遮挡会出现被隐藏的情况 */
  /* 这里的阴影样式就会被遮掉一部分 */
  /* overflow: hidden; */
}

.em-header {
  /* 在nvue中z-index不起作用，但是position: sticky;层级要比absolute高些，所以这里用这个 */
  /* position: sticky;在nvue中会透过swiper */
  /* position: sticky; */
  // position: relative;
  // z-index: 999;
  // top: 0;
  // right: 0;
  // left: 0;
  padding-top: 16px;
  padding-right: 28px;
  padding-bottom: 16px;
  padding-left: 28px;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom-left-radius: 28px;
  border-bottom-right-radius: 28px;
  /* 当前元素为overflow: hidden;时在iOS上，外层或同级元素如果是overflow: scroll;切换页面再回到页面，未显示的滚动区域的内容或暂时被高层的内容遮挡会出现被隐藏的情况 */
  /* overflow: hidden; */
}

.em-header-bg-wrap {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  transition-property: opacity;
  transition-duration: 0.25s;
}

.em-header-bg {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  /* 这样设置border-radius，会导致iOS nvue opacity失效，又是个离谱的坑，把opacity放到外层去吧，不能放一起 */
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom-left-radius: 28px;
  border-bottom-right-radius: 28px;
  /* transition-property: background-color;transition-duration: 0.25s;不能与box-shadow一起使用，否则box-shadow在安卓nvue无法切换样式，比如动态切换颜色 */
  transition-property: background-color;
  transition-duration: 0.25s;
}

.em-header-content {
  position: relative;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  height: 36px;
}

.em-header-title {
  flex: 1;
  text-align: center;
  font-size: 15px;
  font-weight: 700;
}

.em-header-left {
  position: absolute;
  left: 0;
  z-index: 10;
  flex-direction: row;
  flex: 1;
  justify-content: flex-start;
  align-items: center;
}

.em-header-btn {
  position: relative;
  justify-content: center;
  align-items: center;
  width: 36px;
  height: 36px;
  border-radius: 9px;
  /* 当前元素为overflow: hidden;时在iOS上，外层或同级元素如果是overflow: scroll;切换页面再回到页面，未显示的滚动区域的内容或暂时被高层的内容遮挡会出现被隐藏的情况 */
  /* overflow: hidden; */
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.5);
}

.em-header-left-btn {
  transition-property: background-color;
  transition-duration: 0.25s;
}

.em-header-btn-icon {
  display: flex;
  align-items: center;
  font-size: 17px;
  // color: #FFFFFF;
}

.tab-index-head {
  width: 80%;
  height: 80%;
  margin: 0 auto;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  border-bottom: 10px solid rgba(0, 0, 0, 0);

  .tab-item {
    width: 60px;
    height: 70px;
    border-radius: 13px;
    justify-content: space-around;
    align-items: center;
  }
}
</style>
