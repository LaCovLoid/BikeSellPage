<template>
	<div :class="$style.index">
		<div :class="$style.logoContainer">
			<img
				:class="$style.logo"
				src="@/assets/image/footer_logo.png"
				alt=""
			/>
		</div>
		<div :class="$style.textContainer">
			<span :class="$style.top">
				(C) 2022 by BIKICK, All Rights Reserved.
			</span>
			<span :class="$style.bottom">
				커뮤니티의 모든 이용 권리는 바이킥에게 있으며, 저작권의 경우 각
				게시물 저작자에게 있습니다. <br />커뮤니티 약관 위반 시
				이용약관에 따라 추가 제재 및 법적 조치가 진행될 수 있습니다.
			</span>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";
.index {
	margin-top: auto;
	padding-top: 30px;

	display: flex;
	background-color: #eeeeee;
	justify-content: center;
	@include mobile {
		display: block;
	}

	.logoContainer {
		.logo {
			width: 164px;
			height: 58px;
			margin-top: 5px;
		}
	}

	.textContainer {
		margin-left: 20px;

		span {
			display: block;
			text-align: left;
			@include mobile {
				text-align: center;
			}
		}
		.top {
			font-size: 20px;
			font-weight: bold;
			@include mobile {
				font-size: 15px;
			}
		}
		.bottom {
			font-size: 13px;
			@include mobile {
				margin-top: 10px;
				padding-bottom: 20px;
				font-size: 10px;
			}
		}
	}
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component
export default class Footer extends Vue {}
</script>
