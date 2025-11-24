import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    count: 1325967,
    heartStates: {
    },
  },
  getters: {
    getCount(state) {
      return state.count;
    },
    getHeartStates(state) {
      return state.heartStates;
    },
  },
  mutations: {
    setCount(state, newCount) {
      state.count = newCount;
    },
    setHeartStates(state, value) {
      state.heartStates = value;
    }
  },
})
