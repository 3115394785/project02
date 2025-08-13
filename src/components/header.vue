<template>
  <div>
    <div id="header1">
      <!-- <span>品牌</span>
      <span>OrginOs</span>
      <span>体验店</span>
      <span>官网社区</span>
      <span>下载app</span>
      <span>下载app</span>
      <span>下载app</span> -->
      <el-row :gutter="20" style="background-color: #242933;">
  <el-col :span="1.5"><div class="grid-content bg-purple"><span>品牌</span></div></el-col>
  <el-col :span="1.5"><div class="grid-content bg-purple"><span>OrginOs</span></div></el-col>
  <el-col :span="1.5"><div class="grid-content bg-purple"><span>体验店</span></div></el-col>
  <el-col :span="1.5"><div class="grid-content bg-purple"><span>官网社区</span></div></el-col>
  <el-col :span="16"><div class="grid-content bg-purple"></div></el-col>
 <el-col :span="1.5"><div class="grid-content bg-purple"><span>下载app</span></div></el-col>
  <el-col :span="1.5"><div class="grid-content bg-purple"><span>购物车</span></div></el-col>
  <el-col :span="1.5"><div class="grid-content bg-purple"><span>个人中心</span></div></el-col>
</el-row>

    <!-- <div v-if="!userNum">
      <router-link to="/login">登录</router-link>
      <router-link to="/userInfo">个人信息</router-link>
    </div>
    <div v-else>
      <h1>{{ userNum }},您好！</h1>
      <input type="button" value="退出登录" @click="confirmLogout">
      <router-link to="/userInfo">个人信息</router-link>
    </div> -->
  </div>
  </div>
</template>
<style scoped>
  .el-row {
    margin-bottom: 20px;
    &:last-child {
      margin-bottom: 0;
    }
  }
  .grid-content span {
     line-height: 40px;
    font-size: 12px;
  color:#8a8f99; /* 绿色示例 */
}
 

  .grid-content {
    border-radius: 4px;
    min-height: 40px;
  }
</style>
<script>
import axios from 'axios'
export default {
  computed: {
    userNum () {
      return this.$store.state.userNum
    }
  },
  methods: {
    confirmLogout () {
      // 浏览器原生确认框
      if (window.confirm('确定要退出登录吗？')) {
        this.CLogin()
      }
    },
    async CLogin () {
      try {
        await axios.post('/api/userLogout')
        this.$store.commit('CLEAR_USER')
        this.$router.push('/login')
      } catch (e) {
        console.log(e);
        
        alert('退出失败，请稍后重试')
      }
    }
  }
}
</script>