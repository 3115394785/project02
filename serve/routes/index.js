var express = require('express');
var router = express.Router();
var userCtrl=require('../control/user')
/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/api/test', function(req, res, next) {
 userCtrl.test(req,(code,msg,data)=>{
  console.log('成功');
 })
});
router.post('/api/Reg',function(req,res,next){
  userCtrl.Reg(req,(code,msg,data)=>{
    res.send({code:code,msg:msg,data:data})
  })
 })
 router.post('/api/Login',function(req,res,next){
  userCtrl.Login(req,res,(code,msg,data)=>{
    res.send({code:code,msg:msg,data:data})
  })
 })
  router.post('/api/getToken',function(req,res,next){
  userCtrl.getToken(req,(code,msg,data)=>{
    res.send({code:code,msg:msg,data:data})
  })
 })
   router.post('/api/userLogout',function(req,res,next){
  userCtrl.userLogout(req,res,(code,msg,data)=>{
    res.send({code:code,msg:msg,data:data})
  })
 })
module.exports = router;
