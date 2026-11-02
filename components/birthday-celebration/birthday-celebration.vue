<template>
  <view class="birthday-overlay" @touchmove.stop.prevent>
    <view
      v-for="(item, index) in confetti"
      :key="index"
      class="confetti"
      :style="{
        left: item.left,
        backgroundColor: item.color,
        animationDelay: item.delay,
        animationDuration: item.duration,
      }"
    ></view>

    <view
      v-for="(firework, fireworkIndex) in fireworks"
      :key="fireworkIndex"
      class="firework"
      :class="firework.className"
    >
      <view
        v-for="(angle, rayIndex) in fireworkAngles"
        :key="rayIndex"
        class="firework-ray"
        :style="{ transform: `rotate(${angle}deg)` }"
      >
        <view
          class="firework-particle"
          :style="{
            backgroundColor: colors[(rayIndex + fireworkIndex) % colors.length],
            animationDelay: firework.delay,
          }"
        ></view>
      </view>
    </view>

    <view class="birthday-card">
      <text class="birthday-kicker">HAPPY BIRTHDAY</text>
      <view class="cake-halo"><text class="cake">🎂</text></view>
      <text class="birthday-title">生日快乐，{{ displayName }}！</text>
      <text class="birthday-wish">愿新的一岁，心有热爱，所愿皆成。</text>
      <text class="birthday-message">感谢使用劳动课小程序。</text>
      <view class="birthday-stars">
        <text class="star">✦</text>
        <text class="star star-main">✧</text>
        <text class="star">✦</text>
      </view>
      <view class="birthday-button" @click="close">
        <text class="birthday-button-text">收下祝福</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    name: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      colors: ["#ffd166", "#ff6b9d", "#7bdff2", "#c8b6ff", "#ffffff"],
      fireworkAngles: Array.from({ length: 12 }, (_, index) => index * 30),
      fireworks: [
        { className: "firework-left", delay: "-0.2s" },
        { className: "firework-right", delay: "-1s" },
        { className: "firework-top", delay: "-1.8s" },
      ],
      confetti: [
        { left: "6%", color: "#ffd166", delay: "-0.2s", duration: "4.6s" },
        { left: "14%", color: "#ff6b9d", delay: "-2.1s", duration: "5.2s" },
        { left: "23%", color: "#7bdff2", delay: "-1.4s", duration: "4.8s" },
        { left: "32%", color: "#c8b6ff", delay: "-3.3s", duration: "5.5s" },
        { left: "43%", color: "#ffffff", delay: "-0.8s", duration: "4.9s" },
        { left: "54%", color: "#ffd166", delay: "-2.7s", duration: "5.3s" },
        { left: "64%", color: "#ff6b9d", delay: "-1.1s", duration: "4.7s" },
        { left: "73%", color: "#7bdff2", delay: "-3.8s", duration: "5.6s" },
        { left: "82%", color: "#c8b6ff", delay: "-1.8s", duration: "5s" },
        { left: "91%", color: "#ffffff", delay: "-2.9s", duration: "4.5s" },
      ],
    };
  },
  computed: {
    displayName() {
      return this.name || "同学";
    },
  },
  methods: {
    close() {
      this.$emit("close");
    },
  },
};
</script>

<style scoped>
.birthday-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(160deg, #17143b 0%, #3a225f 52%, #7a315e 100%);
}

.birthday-card {
  position: relative;
  z-index: 5;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 610rpx;
  padding: 64rpx 48rpx 52rpx;
  border: 2rpx solid rgba(255, 255, 255, 0.32);
  border-radius: 44rpx;
  box-sizing: border-box;
  box-shadow: 0 28rpx 80rpx rgba(13, 8, 42, 0.45);
  background: rgba(255, 255, 255, 0.95);
  animation: card-enter 0.65s cubic-bezier(0.2, 0.9, 0.25, 1.2) both;
}

.birthday-kicker {
  color: #8b57c7;
  font-size: 22rpx;
  font-weight: 700;
  letter-spacing: 8rpx;
}

.cake-halo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 172rpx;
  height: 172rpx;
  margin-top: 28rpx;
  border-radius: 50%;
  background: linear-gradient(145deg, #fff1b8, #ffd3e2);
  box-shadow: 0 16rpx 40rpx rgba(255, 107, 157, 0.24);
  animation: cake-float 2.4s ease-in-out infinite;
}

.cake {
  font-size: 92rpx;
  line-height: 1;
}

.birthday-title {
  margin-top: 34rpx;
  color: #33234d;
  font-size: 42rpx;
  font-weight: 700;
  text-align: center;
}

.birthday-wish {
  margin-top: 22rpx;
  color: #665674;
  font-size: 27rpx;
  line-height: 1.6;
  white-space: nowrap;
}

.birthday-message {
  margin-top: 10rpx;
  color: rgba(102, 86, 116, 0.5);
  font-size: 21rpx;
  line-height: 1.5;
  text-align: center;
}

.birthday-stars {
  display: flex;
  align-items: center;
  margin-top: 20rpx;
}

.star {
  margin: 0 10rpx;
  color: #f1b83a;
  font-size: 28rpx;
}

.star-main {
  color: #d36ba0;
  font-size: 40rpx;
}

.birthday-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 92rpx;
  margin-top: 30rpx;
  border-radius: 46rpx;
  box-shadow: 0 14rpx 30rpx rgba(126, 70, 177, 0.28);
  background: linear-gradient(100deg, #8d5bd0, #e168a0);
}

.birthday-button:active {
  opacity: 0.88;
  transform: scale(0.98);
}

.birthday-button-text {
  color: #ffffff;
  font-size: 30rpx;
  font-weight: 600;
  letter-spacing: 3rpx;
}

.firework {
  position: absolute;
  z-index: 2;
  width: 1rpx;
  height: 1rpx;
}

.firework-left {
  top: 20%;
  left: 18%;
}

.firework-right {
  top: 27%;
  right: 17%;
}

.firework-top {
  top: 10%;
  left: 55%;
  transform: scale(0.72);
}

.firework-ray {
  position: absolute;
  top: 0;
  left: 0;
  width: 1rpx;
  height: 1rpx;
}

.firework-particle {
  position: absolute;
  top: -5rpx;
  left: -5rpx;
  width: 10rpx;
  height: 22rpx;
  border-radius: 8rpx;
  opacity: 0;
  animation: firework-burst 2.4s ease-out infinite;
}

.confetti {
  position: absolute;
  top: -40rpx;
  z-index: 3;
  width: 13rpx;
  height: 30rpx;
  border-radius: 5rpx;
  opacity: 0.85;
  animation: confetti-fall linear infinite;
}

@keyframes card-enter {
  0% {
    opacity: 0;
    transform: translateY(60rpx) scale(0.88);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes cake-float {
  0%,
  100% {
    transform: translateY(0) rotate(-2deg);
  }
  50% {
    transform: translateY(-12rpx) rotate(2deg);
  }
}

@keyframes firework-burst {
  0%,
  12% {
    opacity: 0;
    transform: translateY(0) scale(0.3);
  }
  18% {
    opacity: 1;
  }
  58% {
    opacity: 1;
    transform: translateY(-132rpx) scale(1);
  }
  78%,
  100% {
    opacity: 0;
    transform: translateY(-168rpx) scale(0.25);
  }
}

@keyframes confetti-fall {
  0% {
    opacity: 0;
    transform: translate3d(0, -40rpx, 0) rotate(0deg);
  }
  10% {
    opacity: 0.9;
  }
  100% {
    opacity: 0;
    transform: translate3d(45rpx, 110vh, 0) rotate(720deg);
  }
}
</style>
