//配置文件
module.exports.db={
    connectionLimit: 100,//最大连接数
    multipleStatements: true,//允许多语句查询
    host:'127.0.0.1',
    port:3306,
    user:'root',
    password:'root',//自己数据库的密码
    database:'mytest1',
    timezone:'+08:00'
}

module.exports.app={
    host:'127.0.0.1',
    port:3000,
    // requireLogin:['/addShopcart','/showShopcart']  //用户需要登录权限
}