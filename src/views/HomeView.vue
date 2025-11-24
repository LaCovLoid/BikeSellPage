<template>
	<div :class="$style.index">
		<div :class="$style.bikeImage">
			<div :class="$style.black">
				<div :class="$style.textContainer">
					<div :class="$style.left">
						<span :class="$style.topText"> 바이킥 </span>
						<span :class="$style.bottomText">
							No.1 국내 이륜차 커뮤니티
						</span>
					</div>
					<div :class="$style.right">
						<span :class="$style.topText">
							{{ count }}
						</span>
						<span :class="$style.bottomText">
							건의 소통이 지금도 건의중!
						</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";
.index {
	.textContainer {
		margin: 0 auto;
		padding-top: 400px;

		display: flex;
		@include mobile {
			padding-top: 200px;
			display: block;
		}

		span {
			color: white;
			display: block;
		}

		.left {
			text-align: left;

			@include mobile {
				margin-left: 30px;
			}

			.topText {
				font-size: 70px;
				font-weight: bold;
			}
			.bottomText {
				margin-top: 40px;
				font-size: 40px;
				font-weight: bold;
				@include mobile {
					margin-top: 20px;
				}
			}
		}
		.right {
			text-align: right;
			margin-left: auto;

			@include mobile {
				margin-top: 100px;
				margin-right: 30px;
			}

			.topText {
				font-size: 70px;
				font-weight: bold;
			}
			.bottomText {
				margin-top: 40px;
				font-size: 40px;
				font-weight: bold;
				@include mobile {
					margin-top: 20px;
				}
			}
		}
	}
	.bikeImage {
		height: 720px;
		width: 100%;
		background-image: url("@/assets/image/index_picture.png");

		background-repeat: no-repeat;
		background-size: cover;
		background-position: center center;

		.black {
			background-color: rgba(#000000, 0.5);
			width: 100%;
			height: 100%;
		}
	}
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

@Component({
	components: {},
})
export default class HomeView extends Vue {
	count = 0;
	countTimer?: any;

	mounted() {
		this.count = this.$store.getters.getCount;
		this.countTimer = setInterval(this.increaseCount, 10);
	}

	increaseCount() {
		this.count += 9;
	}

	beforeDestroy() {
		this.$store.commit("setCount", this.count);
		clearInterval(this.countTimer);
	}
}
</script>
