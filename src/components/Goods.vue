<template>
	<div :class="$style.index">
		<div :class="$style.imageContainer">
			<router-link
				:to="{
					name: 'goodsinfo',
					params: {
						id: goodsInfo.id,
					},
				}"
			>
				<img
					:src="goodsInfo.thumbnail"
					:class="$style.thumbnail"
					alt=""
				/>
			</router-link>
			<img
				v-if="nowState"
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
		<span :class="$style.goodsName">{{ goodsInfo.name }}</span>
		<span>{{ goodsInfo.date }}</span>
	</div>
</template>

<style lang="scss" module>
.index {
	display: inline-block;
	.imageContainer {
		position: relative;

		.thumbnail {
			width: 200px;
			height: 200px;

			border-radius: 24px;
		}
		.heartImage {
			bottom: 20px;
			right: 20px;
			position: absolute;
		}
	}
	span {
		display: block;
	}
	.goodsName {
		font-weight: bold;
	}
}
</style>

<script lang="ts">
import { Bike } from "@/structure/bike";
import { Component, Prop, Vue } from "vue-property-decorator";
import { Dictionary } from "vue-router/types/router";

@Component
export default class Goods extends Vue {
	@Prop() public goodsInfo?: Bike;

	getHeartState?: Dictionary<boolean> | undefined;
	nowState = false;

	mounted() {
		this.getHeartState = this.$store.getters.getHeartStates;
		if (this.getHeartState != undefined && this.goodsInfo != undefined) {
			if (this.getHeartState[this.goodsInfo.id] == undefined) {
				this.getHeartState[this.goodsInfo.id] = false;
				this.$store.commit("setHeartStates", this.getHeartState);
			}
			this.nowState = this.getHeartState[this.goodsInfo.id];
		}
	}

	heartClickHandler() {
		this.nowState = !this.nowState;
		if (this.getHeartState != undefined && this.goodsInfo != undefined) {
			this.getHeartState[this.goodsInfo.id] = this.nowState;
		}
		this.$store.commit("setHeartStates", this.getHeartState);
	}
}
</script>
