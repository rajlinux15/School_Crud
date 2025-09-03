var express =require('express');
var app=express();

var router=express.Router();
router.get('/',function(req,res){
    res.sendFile(__dirname+"/day2.html");
})
router.get('/aboutus',function(req,res){
    res.sendFile(__dirname+"/day3.html");
})

// app.get('/',function(req,res){
//     res.send("index page");
// })
// app.get("/us",function(req,res){
//     res.send("about page");
// })



app.use('/',router)
//app.use('/aboutus',router)




app.listen(5005)