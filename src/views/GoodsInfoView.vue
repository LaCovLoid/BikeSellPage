<template>
	<div :class="$style.index">
		<div :class="$style.container">
			<div :class="$style.imageContainer">
				<img :src="bikeList[selectedId].thumbnail" alt="" />
				<img
					v-if="heart"
					@click="heartClickHandler()"
					:class="$style.heartImage"
					src="@/assets/image/heart_red.png"
					alt=""
				/>
				<img
					v-else
					@click="heartClickHandler()"
					:class="$style.heartImage"
					src="@/assets/image/heart_nothing.png"
					alt=""
				/>
			</div>
			<div :class="$style.textContainer">
				<span :class="$style.name">{{
					bikeList[selectedId].name
				}}</span>
				<span :class="$style.date">{{
					bikeList[selectedId].date
				}}</span>
				<span :class="$style.price"
					>{{ bikeList[selectedId].price }}원</span
				>
				<span :class="$style.contents">
					{{ bikeList[selectedId].contents }}
				</span>
			</div>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";
.index {
	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding-top: 200px;

		display: flex;

		@include mobile {
			display: block;
			padding-top: 150px;
		}

		.imageContainer {
			width: 400px;
			height: 400px;
			position: relative;

			@include mobile {
				width: 100%;
				height: auto;
			}

			img {
				width: 400px;
				height: 400px;

				@include mobile {
					width: 100%;
					height: auto;
				}
			}
			.heartImage {
				width: 24px;
				height: 24px;

				right: 25px;
				bottom: 25px;
				position: absolute;
			}
		}
		.textContainer {
			margin-left: 50px;
			text-align: left;

			@include mobile {
				margin-left: 20px;
			}

			span {
				display: block;
			}
			.name {
				margin-left: -5px;
				font-size: 50px;
				font-weight: bold;
			}
			.date {
				margin-top: 15px;
				font-size: 25px;
			}
			.price {
				margin-top: 40px;
				font-size: 40px;
			}
			.contents {
				margin-top: 50px;
				white-space: pre-wrap;
			}
		}
	}
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

import Products from "@/assets/json/products.json";
import { Bike } from "@/structure/bike";
import { Dictionary } from "vue-router/types/router";

@Component({
	components: {},
})
export default class GoodsInfoView extends Vue {
	getHeartState: Dictionary<boolean> | undefined;
	goodsId?: number;
	selectedId = 0;

	bikeList: Bike[] = [];
	heart = false;

	mounted() {
		this.goodsId = Number(this.$route.params.id);
		this.getHeartState = this.$store.getters.getHeartStates;
		this.bikeList = Products.products;

		for (var i = 0; i < this.bikeList.length - 1; i++) {
			if (this.bikeList[i].id == this.goodsId) {
				this.selectedId = i;
			}
		}

		if (this.getHeartState != undefined) {
			if (
				this.getHeartState[this.bikeList[this.selectedId].id] ==
				undefined
			) {
				this.getHeartState[this.bikeList[this.selectedId].id] = false;
				this.$store.commit("setHeartStates", this.getHeartState);
			}
			this.heart = this.getHeartState[this.goodsId];
		}
	}

	heartClickHandler() {
		this.heart = !this.heart;
		if (this.getHeartState != undefined) {
			this.getHeartState[this.goodsId ?? 0] = this.heart;
		}
		this.$store.commit("setHeartStates", this.getHeartState);
	}
}
</script>
