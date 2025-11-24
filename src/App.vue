<template>
	<div id="app">
		<Header />
		<router-view />
		<Menubar />
		<Footer />
	</div>
</template>

<style lang="scss">
* {
	box-sizing: border-box;
}
body {
	min-width: 300px;
	margin: 0;
}

#app {
	margin: 0;
	padding: 0;
	border: 0;
	text-align: center;
}
</style>


<script lang="ts">
import { Component, Vue } from "vue-property-decorator";

import Header from "@/components/Header.vue";
import Menubar from "@/components/Menubar.vue";
import Footer from "@/components/Footer.vue";

@Component({
	components: {
		Header,
		Menubar,
		Footer,
	},
})
export default class App extends Vue {}
</script>