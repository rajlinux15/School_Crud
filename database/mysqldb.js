var mysql=require('mysql2');
var con=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'1234',
    database:'raj1'

});

// con.connect(function(err){
//     if(err)throw err;
//     console.log("succesfully connected");
//     con.query("CREATE DATABASE raj1",function(err,result){
//         if(err) throw err;
//         console.log("DATABASE CREATED YAY",result);
//     })
// });

// con.connect(function(err){
//     if(err) throw err ;
//     console.log("connected");
//     let sql= "create table students2 (name char(255), address varchar(255), email varchar(255), age int, class int)"
//     con.query(sql, function(err, result){
//         if(err) throw err
//         console.log("table created");
//   });
// });
// con.connect(function(err){
//     if(err) throw err ;
//     console.log("connected");
//     let sql= "insert into students2(name, address ,email ,age , class) values ('raj soni', 'south delhi' , 'raj@gmail.com', 15 , 8)"
//     con.query(sql, function(err, result){
//         if(err) throw err
//         console.log("table created");
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   console.log("Connected!");
//   let sql = "INSERT INTO students2 (name, address, email ,age , class) VALUES ?";
//   let values = [
//     ['John', 'Highway 71', 'john@gmail.com', 14 , 7],
//     ['Peter', 'Lowstreet 4','peter@gmail.com',13,6],
//     ['Amy', 'Apple st 652','amy@gmail.com',12,5],
//     ['Hannah', 'Mountain 21','hannah@gmail.com',14,7],
    
//   ];
//   con.query(sql, [values], function (err, result) {
//     if (err) throw err;
//     console.log("Number of records inserted: " + result.affectedRows);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2", function (err, result, fields) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
//  con.connect(function(err){
//   if(err) throw err ;
//   con.query("select name , address , email from students2",function(err,result,fields){
//     if (err) throw err;
//     console.log(fields,result,);
//   });
//  });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age = '14'", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE name like 'r%' ", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age > 13 ", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age >= 13", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age <> 14", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age between 13 and 15", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE class in(7,8) ", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });

// AND OPERATOR
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age=14 and class=7 ", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });

// OR opertor 
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE age=14 or age=15 ", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE not age=14  ", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE not age=14 and not age=12", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   con.query("SELECT * FROM students2 WHERE class='7' AND (age='13' OR age='14')", function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
// con.connect(function(err) {
//   if (err) throw err;
//   let sql="insert into students2(ID) values ?";
//   let values=[[1],
//               [2],
//               [3],
//               [4],
//               [5]];
//   con.query(sql,[values], function (err, result) {
//     if (err) throw err;
//     console.log(result);
//   });
// });
con.connect(function(err) {
  if (err) throw err;
  con.query("SELECT * FROM students2 ", function (err, result) {
    if (err) throw err;
    console.log(result);
  });
});