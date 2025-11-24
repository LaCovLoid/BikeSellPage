<template>
	<div :class="$style.index">
		<div :class="$style.list">
			<GoodsComponent
				:goodsInfo="bikeList[index]"
				v-for="(item, index) in bikeList"
				:key="index"
				:class="$style.goods"
			/>
		</div>
	</div>
</template>

<style lang="scss" module>
@import "@/assets/scss/utils.scss";

.index {
	.list {
		max-width: 1280px;
		margin: 0 auto;
		padding-top: 200px;

		text-align: left;

		@include mobile {
			text-align: center;
		}

		.goods {
			width: 200px;
			margin: 25px;
			vertical-align: top;
		}
	}
}
</style>

<script lang="ts">
import { Component, Vue } from "vue-property-decorator";
import GoodsComponent from "@/components/Goods.vue";

import Products from "@/assets/json/products.json";

import { Bike } from "@/structure/bike";

@Component({
	components: {
		GoodsComponent,
	},
})
export default class GoodsListView extends Vue {
	bikeList: Bike[] = [];

	mounted() {
		this.bikeList = Products.products;
	}
}
</script>
