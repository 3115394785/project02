import Vue from 'vue'
import VueRouter from 'vue-router'
import store from '@/store'   // 引入仓库

// import HomeView from '../views/HomeView.vue'

Vue.use(VueRouter)
import axios from 'axios'
const routes = [
  {
    path: '/',
    name: 'home',
    component:()=>import('../views/home.vue')
  },
    {
    path: '/login',
    name: 'login',
    component:()=>import('../views/userLogin.vue')
  },
  {
    path: '/register',
    name: 'register',
    component:()=>import('../views/userRegister.vue')
  },
  {
    path: '/userInfo',
    name: 'userInfo',
    component:()=>import('../views/userInfo.vue'),
    meta: { requiresAuth: true } // 需要登录才能访问
  },
  
    // path: '/about',
    // name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    // component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach((to,form,next)=>{
  if(to.meta.requiresAuth){
    axios({
      method:'post',
      url:'api/getToken'
    }).then((res)=>{
      if(res.status==200){
        next()
      }else{
        alert('请登录！')
        routes.push('/')
      }
    })
    }else{
      next()
    }
})
export default router
