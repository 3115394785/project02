import Vue from 'vue'
import Vuex from 'vuex'
import createPersistedState from 'vuex-persistedstate'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

Vue.use(ElementUI);

Vue.use(Vuex)

export default new Vuex.Store({
  state: { userId: null, userNum: null },
  mutations: { SET_USER: (s, p) => Object.assign(s, p),  CLEAR_USER: state => {
    state.userId = null
    state.userNum = null
  }},
  plugins: [
    createPersistedState({
      storage: window.localStorage,   // 或 sessionStorage / Cookie
      key: 'myApp',                   // localStorage 键名
      paths: ['userId', 'userNum']    // 只持久化这两个字段
    })
  ]
})