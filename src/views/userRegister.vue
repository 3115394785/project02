<template>
  <div>
    <input type="text" value v-model="userNum" />账号
    <input type="text" value v-model="userPsw" />密码
    <input type="button" value="注册" @click="reg()" />
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      userNum: "",
      userPsw: ""
    };
  },
  methods: {
    reg() {
      if (this.userNum && this.userPsw) {
        axios({
          url: "/api/Reg",
          method: "post",
          data: {
            userNum: this.userNum,
            userPsw: this.userPsw
          }
        }).then(res=>{
       console.log(res.data);
       if(res.data.code==200){
        alert('注册成功')
        this.$router.push('/login')
       }else if(res.data.code==102){
       return alert("账号已存在！")
       }else{
        return alert("注册失败！")
       }
        })
      } else {
        return alert("请输入账号或密码");
      }
      
    }
  }
};
</script>

<style>
</style>