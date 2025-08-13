<template>
  <div>
    <input type="text" value="" v-model="userNum">账号
    <input type="text" value="" v-model="userPsw">密码
    <input type="button" value="登录" @click="Login">
    <router-link to="/register"><span>没有账号？点击注册</span></router-link>
  </div>
</template>

<script>
import axios from'axios'
export default {
 data(){
  return{
    userNum:'',
    userPsw:''
  }
 },
methods:{
 Login(){
  if(this.userNum&&this.userPsw){
    axios({
      url:'/api/Login',
      method:'post',
      data:{
            userNum: this.userNum,
            userPsw: this.userPsw
      }
    }).then(res=>{
      if(res.data.code=200){
        const {userId,userNum}=res.data.data
        alert('登录成功！')
        this.$store.commit('SET_USER', {
  userId: userId,
  userNum: userNum
})
        this.$router.push('/')
      }
      
    })
  }else{
    alert('请输入账号或密码！')
  }
 }
}
}
</script>

<style>

</style>