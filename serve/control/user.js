
var db = require('../model/db');
var jwt=require('jsonwebtoken');
const secretKey = 'liuwenkangshijiediyishuai';
function setToken(userId,userNum){
    return jwt.sign(
        {userId,userNum},
        secretKey,
        { expiresIn: '7d' }
    )
    }

module.exports.test=function test(res,callback){
db.dbsql(`INSERT INTO user(userNum,userPsw) VALUES(?,?)`,[1,1],(err,results)=>{
    if(err){
    }else{
        console.log('成功');
        
    }
})
}

module.exports.Reg=function Reg(req,callback){
    console.log(req.body);
    var sql=`SELECT COUNT(*) 
FROM user 
WHERE userNum=?;`
db.dbsql(sql,req.body.userNum,(err,results)=>{
    console.log(results[0]['COUNT(*)']);
    
    if(results[0]['COUNT(*)']==0){
        var sql2=`insert into user values(?,?,null)`
db.dbsql(sql2,[req.body.userNum,req.body.userPsw],(err,results)=>{
    if(err){
       return  callback(101,'注册失败')
    }else{
        return callback(200,'注册成功！') 
        
    }
})
    }else{
        return callback(102,'账号已经存在')
    }
    
})
}
module.exports.Login=function (req,res,callback){
    var sql=`select userPsw,userId,userNum from user where userNum=?`
    db.dbsql(sql,req.body.userNum,(err,results)=>{
        if(results[0]['userPsw']==req.body.userPsw){
            const gettoken=setToken(results[0]['userId'],results[0]['userNum'])
            // 应该是 'function'
            res.cookie('user_token',gettoken,{
                maxAge:7 * 24 * 60 * 60 * 1000,
                path:'/api/getToken',
            })
            
       return callback(200,'登录成功！',{token:gettoken,userId:results[0]['userId'],userNum:results[0]['userNum']})
        }else{
         return callback(400,'登录成功！')
        }
        
    })
}
module.exports.getToken=function(req,callback){
    const token = req.cookies.user_token
    if(!token){
        return callback(401,"请登录!")
    }else{
        try{
 const decoded = jwt.verify(token, secretKey);
         console.log(decoded);
          return callback(200,'token存在')
        }catch(err){
   console.log(err);
   
        }
        
    }
    
}
module.exports.userLogout=function(req,res,callback){
    try{res.clearCookie('user_token') 
    res.json({ code: 200 })
    }catch(e){
        console.log(e);
        
    }
}
