<template>
  <view class="em-page-wrap" @touchstart="touchstart()">
    <view class="em-page" :style="[styles.wrap]">
      <slot></slot>
    </view>
  </view>
</template>

<script>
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
export default {
  name: "em-page", // em全称，explain-mall，表示explain商城UI组件库
  props: {
    emStyles: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      styles: {
        wrap: {
          "background-color": "rgba(0,0,0,0)",
        },
      },
    };
  },
  emit: ["touchstart"],
  methods: {
    touchstart() {
      this.$emit("touchstart");
    },
  },
  computed: {
    pageStyles() {
      this.$data.styles.wrap = app.$getThemeStyle(["bg-color--1"]);
    },
  },
};
</script>

<style>
.em-page-wrap {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

/* #ifdef MP-WEIXIN */

:host {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  align-content: flex-start;
}

/* #endif */

.em-page {
  flex: 1;
  transition-property: background-color;
  transition-duration: 0.25s;
}
</style>
