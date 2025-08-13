<template>
  <div>
    <Appheader/>
    <h1>{{ userNum }},下午好！</h1>
  </div>
</template>

<script>
import Appheader from '@/components/header.vue'
export default {
    components:{
Appheader
    },
computed:{
    userId(){
        return this.$store.state.userId
    },
    userNum(){
        return this.$store.state.userNum
    },
    }
}

</script>

<style>

</style>