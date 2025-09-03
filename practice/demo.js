var http=require("http");
http.createServer(function(req,res)
{
    res.write('<h1>hello from node js server</h1>');
    res.write("hello from node js server3");
    res.write("hello from node js server3");
    res.end();
}).listen(5200)