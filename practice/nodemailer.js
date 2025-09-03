var nodeMailer=require('nodemailer');
var transport=nodeMailer.createTransport({
    host:'smtp.gmail.com',
    port:587,
    secure:false,
    requireTLS:true,
    auth:{
        user:'rajsoniadmn15@gmail.com',
        pass:'aqrk ttlm awco xdqa',
    }
});
var mailOptions={
    from:'harshsoniadmn6@gmail.com' ,
    to:'rajsoniadmn15@gmail.com',
    subject:'node mail',
    text :"hello node"
}
transport.sendMail(mailOptions,function(error,info)
{
    if(error)
    {console.log(error);

    }
    else{
        console.log("email sent",info.response);
    }
})