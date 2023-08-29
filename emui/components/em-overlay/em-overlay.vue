<template>
	<view v-if="isBlocking" class="overlay"></view>
</template>

<script>
	export default {
		name: 'em-overlay', //遮罩层
		data() {
			return {
				isBlocking: false, // 控制遮罩层的显示与隐藏
			};
		},
		computed: {
			changeOverlay() {
				this.isBlocking = this.$store.state.isShowOverlay;
			}
		}
	}
</script>

<style>
	.overlay {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background-color: rgba(0, 0, 0, 0.5);
		/* 透明黑色 */
		z-index: 9999;
		/* 放置在最上层 */
	}
</style>