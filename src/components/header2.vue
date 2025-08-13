<template>
  <div>
    <div>
        <el-row :gutter="20">
  <el-col :span="6"><div class="grid-content bg-purple"><img src="../../public/images/vivologo3.png" alt="" class="el-col-img1"></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>X系列</span></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>S系列</span></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>Y系列</span></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>IQOO系列</span></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>智能硬件</span></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>商城</span></div></el-col>
  <el-col :span="2"><div class="grid-content bg-purple"><span>服务</span></div></el-col>
  <el-col :span="4"><div class="grid-content bg-purple"><img src="../../public/images/searchLogo.png" alt="" class="el-col-img2"></div></el-col>
</el-row>
    </div>
  </div>
</template>

<script>
export default {

}
</script>

<style scoped>
 .el-row {
    max-height: 86px;
    margin-bottom: 20px;
    &:last-child {
      margin-bottom: 0;
    }
  }
  .grid-content span {
    font-size: 14px;
     line-height: 86px;
     height: 86px;
        font-weight: 400;
            
  color:#242933; /* 绿色示例 */
}
  .el-col-img1{
    margin-top:22px;
    height: 35px;
    width: 105px;
  }
.el-col-img2{
    margin-top:30px ;
    margin-left: 50px;
    height: 28px;
    width: 28px;
}
    .grid-content {
    border-radius: 4px;
    min-height: 86px;
  }
</style>