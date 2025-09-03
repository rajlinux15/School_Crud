var express=require('express');
var cookieParser = require('cookie-parser');
var session = require('express-session');
let app=express();
app.use(express.static('public'));
app.use(express.static('upload'));
let router =require('./controller/router');
app.set('view engine','ejs');
const conn= require('./database/mongodb');
const bodyParser= require('body-parser');



app.use(cookieParser());
app.use(session({
    key:'user_sid',
    secret:"somerandomstuff",
    resave:false,
    saveUninitialized:false,
    cookie:{
        expires:60000
    },
}));


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use('/',router);
app.listen(8050);