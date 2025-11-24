<template>
	<div :class="$style.index">
		<div :class="$style.container">
			<div :class="$style.logo">
				<img
					src="@/assets/image/bi_logo.png"
					:class="$style.logoImage"
					alt=""
				/>
			</div>
			<div :class="$style.text">
				<span>
					이륜차의 상징인
					<span :class="$style.boldText"> ‘오토바이’ </span>
					를<br />
					심볼화하였으며<br />
					<span :class="$style.redText">적색 포인트</span>는<br />
					<span :class="$style.boldText">‘고 RPM’ 및 ‘속도’</span> 를
					상징합니다.
				</span>
			</div>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";
.index {
	.container {
		height: 720px;
		max-width: 1280px;
		margin: 0 auto;
		padding-top: 150px;

		display: flex;
		align-items: center;
		@include mobile {
			display: block;
		}

		.logo {
			width: 50vw;
			@include mobile {
				width: 100%;
				margin: 0 auto;
				margin-top: 100px;
			}
			.logoImage {
				@include mobile {
					width: 325px;
				}
			}
		}
		.text {
			width: 50vw;
			margin-left: auto;

			text-align: left;

			@include mobile {
				width: 100%;
				margin: 0 auto;
				margin-top: 50px;
				text-align: center;
			}

			span {
				font-size: 32px;
				@include mobile {
					font-size: 18px;
				}
			}
			.boldText {
				font-weight: bold;
			}
			.redText {
				color: red;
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
export default class BiView extends Vue {}
</script>
