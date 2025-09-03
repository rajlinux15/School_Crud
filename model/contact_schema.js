const { render } = require('ejs');
var mongoose =require('mongoose');

const contactSchema= new mongoose.Schema({
    yourname:
    {
        type:String,
        required: true
    },
    email:
    {
        type:String,
        required: true
    },
    subject:
    {
        type:String,
        required: true
    },
    message:{
        type:String,
        required:true
    },
  
});

const contactSchema1= new mongoose.model("contact",contactSchema);
module.exports = contactSchema1;
