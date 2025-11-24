<template>
	<div :class="$style.index">
		<div :class="$style.container">
			<div :class="$style.logo">
				<img src="@/assets/image/download_logo.png" alt="" />
			</div>
			<div :class="$style.text">
				<span>“이륜차 중고거래,</span><span>커뮤니티는 바이킥”</span>
			</div>
			<div :class="$style.downloadImage">
				<a
					href="https://www.youtube.com/watch?v=srYREQyMzOo"
					target="_blank"
				>
					<img src="@/assets/image/download_apple.png" alt="" />
				</a>
				<a href="https://www.mma.go.kr/index.do" target="_blank">
					<img src="@/assets/image/download_google.png" alt="" />
				</a>
			</div>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";
.index {
	.container {
		.logo {
			padding-top: 250px;
		}
		.text {
			margin: 60px;
			span {
				@include mobile {
					display: block;
				}
				font-size: 42px;
				font-weight: bold;
			}
		}
		.downloadImage {
			margin-top: 50px;
			margin-bottom: 50px;
			height: auto;

			img {
				margin: 10px;
				@include mobile {
					margin: 0 auto;
					margin-top: 20px;
					display: block;
				}
			}
		}
	}
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
	components: {},
})
export default class AppDownloadView extends Vue {}
</script>
