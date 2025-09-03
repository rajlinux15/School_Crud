const { render } = require('ejs');
var mongoose =require('mongoose');
const bcrypt = require('bcrypt');

const registerSchema= new mongoose.Schema({
    fullname:
    {
        type:String,
        required: true
    },
    rollno:
    {
        type:String,
        required: true
    },
    
    email:{
        type:String,
        required:true
    },
    class:{
        type:String,
        required:true
    },
     phoneno:
    {
        type:Number,
        required: true
    },
    password:{
        type:String,
        required:true
    },
});

registerSchema.pre('save',  function(next) {
    if (!this.isModified('password')) {
        return next();
    }
    this.password = bcrypt.hashSync(this.password, 10);
    next();
});
registerSchema.methods.comparePassword = function(plaintext,callback) {
    return callback(null,bcrypt.compareSync(plaintext, this.password));
};
const registerSchema1= new mongoose.model("register",registerSchema);
module.exports = registerSchema1;
