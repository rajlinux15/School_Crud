let mysql=require('mysql2')
let con=mysql.createConnection({
 host:'localhost',
 user:'root',
 password:'1234',
 database:''

});

con.connect(function(err){
    if (err) throw err;
    console.log("connected");
    con.query("show databases",function(err,result){
        if (err) throw err;
        console.log(result);
    })
});