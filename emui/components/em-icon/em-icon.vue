<template>
  <text
    class="em-icon"
    :class="[
      iconClass,
      sizeClass,
      {
        'ri-fw': fixedWidth,
      },
    ]"
    :style="computedStyle"
  >
    {{ iconContent }}
  </text>
</template>

<script>
// Remix Icon v4.6.0
// #ifdef APP-NVUE
import remixicon from "remixicon";

const dom = uni.requireNativePlugin("dom");
dom.addRule("fontFace", {
  fontFamily: "remixicon",
  src: `url('${remixicon}')`,
});
// #endif

export default {
  name: "em-icon",
  props: {
    // 图标名称，支持完整的 ri- 格式或简写
    name: {
      type: String,
      default: "",
    },

    // 图标风格：line(线性) 或 fill(填充)
    iconStyle: {
      type: String,
      default: "line",
      validator(value) {
        return ["line", "fill"].includes(value);
      },
    },

    // 图标大小：支持预设尺寸或自定义
    size: {
      type: [String, Number],
      default: "1x",
      validator(value) {
        const presetSizes = [
          "xxs",
          "xs",
          "sm",
          "1x",
          "lg",
          "xl",
          "2x",
          "3x",
          "4x",
          "5x",
          "6x",
          "7x",
          "8x",
          "9x",
          "10x",
        ];
        return presetSizes.includes(value) || !isNaN(parseFloat(value));
      },
    },

    // 颜色
    color: {
      type: String,
      default: "",
    },

    // 固定宽度
    fixedWidth: {
      type: Boolean,
      default: false,
    },

    // 兼容旧版本的 unicode 属性
    unicode: {
      type: String,
      default: "",
    },
  },

  computed: {
    // 计算图标类名
    iconClass() {
      if (this.unicode) {
        // 兼容旧版本使用方式
        return "remixicon";
      }

      if (!this.name) {
        return "remixicon";
      }

      let iconName = this.name;

      // 如果不是以 ri- 开头，添加前缀
      if (!iconName.startsWith("ri-")) {
        iconName = `ri-${iconName}`;
      }

      // 如果没有指定风格后缀，添加风格
      if (!iconName.endsWith("-line") && !iconName.endsWith("-fill")) {
        iconName = `${iconName}-${this.iconStyle}`;
      }

      return iconName;
    },

    // 计算尺寸类名
    sizeClass() {
      const presetSizes = [
        "xxs",
        "xs",
        "sm",
        "1x",
        "lg",
        "xl",
        "2x",
        "3x",
        "4x",
        "5x",
        "6x",
        "7x",
        "8x",
        "9x",
        "10x",
      ];

      if (presetSizes.includes(this.size)) {
        return `ri-${this.size}`;
      }

      return "";
    },

    // 计算内联样式
    computedStyle() {
      const styles = {};

      // 自定义颜色
      if (this.color) {
        styles.color = this.color;
      }

      // 自定义尺寸（非预设值）
      const presetSizes = [
        "xxs",
        "xs",
        "sm",
        "1x",
        "lg",
        "xl",
        "2x",
        "3x",
        "4x",
        "5x",
        "6x",
        "7x",
        "8x",
        "9x",
        "10x",
      ];
      if (!presetSizes.includes(this.size)) {
        if (typeof this.size === "number") {
          styles.fontSize = `${this.size}px`;
        } else if (typeof this.size === "string" && this.size !== "1x") {
          // 处理类似 "35rpx", "30px" 等字符串
          styles.fontSize = this.size;
        }
      }

      return styles;
    },

    // 计算图标内容
    iconContent() {
      // 兼容旧版本的 unicode 使用方式
      if (this.unicode) {
        return this.unicode;
      }

      return "";
    },
  },
};
</script>

<style>
/* 引入remixicon图标库 */
/* #ifndef APP-NVUE */
@import "./iconfont/remixicon/remixicon.css";
/* #endif */

/* #ifdef APP-NVUE */
.remixicon {
  font-family: remixicon !important;
  font-style: normal;
}
/* #endif */

/* 基础图标样式 */
.em-icon {
  font-family: "remixicon" !important;
  font-style: normal;
  font-weight: normal;
  font-variant: normal;
  text-transform: none;
  line-height: 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  display: inline-block;
  text-rendering: auto;
}

/* #ifdef MP-WEIXIN */
:host {
  display: flex;
  justify-content: center;
  align-items: center;
}
/* #endif */
</style>
