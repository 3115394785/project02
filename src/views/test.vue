<template>
  <div>
    <div>
        <input type="button" value="test" @click="test1(test2)">
    </div>
  </div>
</template>

<script>
export default {
methods:{
    test1(bb){
bb()
    },
    test2(){
        console.log('1');
        
    }
}
}
</script>

<style>

</style>