const fs = require('fs');
var text = "raj is the best but not feeling well currently ."
console.log("writing synchronously")
fs.writeFileSync("input.txt", text);

console.log("writing asynchronously");
fs.writeFile('input.txt',text , function (err){
    if(err)
        console.log(err);
    else
    console.log("operation complete");
    
    
});
