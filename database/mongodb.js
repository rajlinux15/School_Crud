const mongoose = require('mongoose');

var conn=mongoose.connect
("mongodb+srv://rajsoniadmn15:Rajmongo15@cluster0.v9cclbw.mongodb.net/student?retryWrites=true&w=majority&appName=Cluster0",)
//("mongodb://localhost:27017/",)
    .then(()=>console.log("connection successfull.."))
    .catch((err)=>console.log(err));

    module.exports=conn;
