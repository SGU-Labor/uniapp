<template>
  <!-- 这个页面如果换成nvue，iPhoneXsMax启动时间在7-8秒。vue只需要1-2秒，nvue反而变慢了，就算重新建一个空白nvue文件也要7-8秒启动时间，与页面里写了什么东西无关 -->
  <view
    class="loading"
    :style="[$em.$getThemeStyle(['bg-color-1'])]"
    @touchmove.stop.prevent
  >
    <view class="loading-box" :class="{ loaded: !loading }">
      <view class="square-gradient">
        <view
          class="gradient"
          :style="[$em.$getThemeStyle(['bg-color-3'])]"
          v-for="(item, index) in 9"
          :key="index"
        ></view>
      </view>
      <text
        class="tip-text"
        :style="{
          color: $em.$getThemeStyle(['bg-color-3'])['background-color'],
        }"
        >{{ countDownInfo }}</text
      >
    </view>
    <birthday-celebration
      v-if="showBirthdayCelebration"
      :name="birthdayName"
      @close="closeBirthdayCelebration"
    ></birthday-celebration>
  </view>
</template>

<script>
import dayjs from "dayjs";
import Store from "@/store";
import BirthdayCelebration from "@/components/birthday-celebration/birthday-celebration.vue";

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
  components: {
    BirthdayCelebration,
  },
  data() {
    return {
      loading: true,
      countDownInfo: "",
      showBirthdayCelebration: false,
      birthdayName: "",
    };
  },
  created() {
    this.$em = app.$em;
  },
  async onLoad(options) {
    // 获取校园网开放时间范围
    let campusNetOpenRange = Store.state.settingConfig.campusNetOpenRange;

    // 当前时间
    let currentTime = dayjs();
    // 校园网开放开始时间
    let campusNetStartTime = dayjs(
      currentTime.format("YYYY-MM-DD ") + campusNetOpenRange.split("~")[0],
      "YYYY-MM-DD HH:mm",
    );
    // 校园网开放截止时间
    let campusNetEndTime = dayjs(
      currentTime.format("YYYY-MM-DD ") + campusNetOpenRange.split("~")[1],
      "YYYY-MM-DD HH:mm",
    );

    // 在校园网时间范围内
    if (
      !(
        currentTime.isAfter(campusNetStartTime) &&
        currentTime.isBefore(campusNetEndTime)
      )
    ) {
      for (let i = 7; i > 0; i--) {
        this.countDownInfo = "请勿在午夜使用小程序\n" + i + " 秒后进入 ~";
        await app.$threadSleep(1000);
      }
      this.countDownInfo = "请勿在午夜使用小程序\n即将进入 ~";
    }

    // 处理token拦截器
    await uni.$api.isTokenEffective();

    // 使用本地缓存的个人信息判断今天是否为生日。
    await this.showBirthdayCelebrationIfNeeded();

    // 生日庆祝结束后再监听新公告；启动页只缓存变更，由实际页面就绪后展示。
    if (Store.state.settingConfig.enableNotice) {
      uni.$api.subscribeNotice().catch((error) => {
        console.error("启动公告数据监听失败");
        console.error(error);
      });
    }

    // 验证通过，跳转页面
    // 获取要跳转的页面路径，如果没有则返回首页路径
    let redirectPath = options.redirect || "/pages/index/index";

    // 跳转页面
    // 增加一个loading消除的过渡效果，让跳转看起来更生动
    this.loading = false;

    // 配合过渡效果
    setTimeout(() => {
      // 在App-nvue使用预加载页面可以避免闪烁
      app.$reLaunch({
        url: decodeURIComponent(redirectPath),
      });
    }, 250);
  },
  methods: {
    showBirthdayCelebrationIfNeeded() {
      const userInfo = uni.getStorageSync("userInfo") || {};
      const birthday = String(userInfo.dateBirth || "").replace(/\D/g, "");
      const today = dayjs().format("YYYY-MM-DD");
      const isBirthday =
        birthday.length === 8 &&
        birthday.slice(4, 8) === dayjs().format("MMDD");
      const studentID = userInfo.studentID || "unknown";
      const storageKey = `birthdayCelebrated:${studentID}:${today}`;

      if (!isBirthday || uni.getStorageSync(storageKey)) {
        return Promise.resolve();
      }

      this.birthdayName = userInfo.name || "同学";
      uni.setStorageSync(storageKey, true);
      this.showBirthdayCelebration = true;

      return new Promise((resolve) => {
        this.birthdayCelebrationResolve = resolve;
      });
    },
    closeBirthdayCelebration() {
      this.showBirthdayCelebration = false;

      if (this.birthdayCelebrationResolve) {
        this.birthdayCelebrationResolve();
        this.birthdayCelebrationResolve = null;
      }
    },
  },
};
</script>

<style>
.loading {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 10;
  opacity: 1;
}

.loading-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: 1;
  transition-property: opacity;
  transition-duration: 0.25s;
}

.loaded {
  opacity: 0;
}

.square-gradient {
  display: flex;
  flex-wrap: wrap;
  position: relative;
  width: 60px;
  height: 60px;
  box-sizing: border-box;
}

.gradient {
  width: 20px;
  height: 20px;
  border-radius: 5px;
}

.tip-text {
  margin-top: 40rpx;
  font-size: 30rpx;
  line-height: 1.6;
  text-align: center;
}

.gradient {
  animation: gradient 1s infinite linear;
}

.square-gradient .gradient:nth-child(1) {
  animation-delay: -1s;
}

.square-gradient .gradient:nth-child(2) {
  animation-delay: -0.9s;
}

.square-gradient .gradient:nth-child(3) {
  animation-delay: -0.8s;
}

.square-gradient .gradient:nth-child(4) {
  animation-delay: -0.9s;
}

.square-gradient .gradient:nth-child(5) {
  animation-delay: -0.8s;
}

.square-gradient .gradient:nth-child(6) {
  animation-delay: -0.7s;
}

.square-gradient .gradient:nth-child(7) {
  animation-delay: -0.8s;
}

.square-gradient .gradient:nth-child(8) {
  animation-delay: -0.7s;
}

.square-gradient .gradient:nth-child(9) {
  animation-delay: -0.6s;
}

@keyframes gradient {
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.1);
  }

  100% {
    transform: scale(1);
  }
}
</style>
