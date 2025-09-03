var mongoose =require('mongoose');

const noticeSchema= new mongoose.Schema({
    title:
    {
        type:String,
        required: true
    },
    noticeimg:
    {
        type:String,
        required: true
    },
    date:
    {
        type:Date,
        required: true
    },
    detail:{
        type:String,
        required:true
    },
  
});

const noticeSchema1= new mongoose.model("notice", noticeSchema);
module.exports = noticeSchema1;
