<template>
	<div :class="$style.index">
		<router-link to="/">
			<img
				:class="$style.logo"
				src="@/assets/image/index_logo.png"
				alt=""
			/>
		</router-link>
	</div>
</template>

<style lang="scss" module>
.index {
	left: 0;
	right: 0;
	position: fixed;

	z-index: 1;
	background-color: rgba(#ffffff, 0.5);
	.logo {
		margin-top: 30px;
		margin-bottom: 30px;
	}
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component
export default class Header extends Vue {}
</script>
