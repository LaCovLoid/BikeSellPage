import Vue from 'vue'
import VueRouter, { RouteConfig } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import GoodsListView from '../views/GoodsListView.vue'
import AppDownloadView from '../views/AppDownloadView.vue'
import BiView from '../views/BiView.vue'
import GoodsInfoView from '../views/GoodsInfoView.vue'

Vue.use(VueRouter)

const routes: Array<RouteConfig> = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/bi',
    name: 'bi',
    component: BiView
  },
  {
    path: '/goods',
    name: 'goods',
    component: GoodsListView
  },
  {
    path: '/download',
    name: 'download',
    component: AppDownloadView
  },
  {
    path: '/goodsinfo/:id',
    name: 'goodsinfo',
    component: GoodsInfoView
  },

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
