<template>
	<div :class="$style.index">
		<div :class="$style.menuContainer">
			<span :class="$style.link">
				<router-link to="/bi">BI</router-link>
			</span>
			<span :class="$style.link">
				<router-link to="/goods">중고매물보기</router-link>
			</span>
			<span :class="$style.link">
				<router-link to="/download">앱 다운로드</router-link>
			</span>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";
.index {
	.menuContainer {
		.link {
			height: 27px;

			margin-top: 70px;
			margin-bottom: 40px;

			font-size: 18px;
			text-align: center;
			display: inline-block;

			a {
				color: black;
				text-decoration: none;

				margin: 40px;
				@include mobile {
					margin: 20px;
				}
			}
		}
	}
}
</style>

<style lang="scss">
router-link-exact-active {
	font-weight: bold;
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component
export default class Menubar extends Vue {}
</script>
