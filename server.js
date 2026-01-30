const fs = require("node:fs");
// appendFile => ye krta hai jo file banaya hu usi file ke ander or kya add krna hai add karta hai

//writefile => file and file ka ander ka code likhata hai

// appendfile and write file same to same work krta hai bs frk bs etna hai ki
// appendfile  file ka ander ka code add krta hai

// fs.appendFile("hey.txt", "hey helllo kese ho---- main bad me aaya hu", function (err) {
//   if (err) console.error(err);
//   else console.log("done");
// });

// rename=> rename tin paramerter leta hai first old file ka name and second new file ka nam jo tum rkhna chahte ho or ek error handle k liye ek function

// fs.rename("hey.txt","hello ji",function(err){

//     if(err) console.err(err)
//     else console.log("done")
// })

// copyFile=>ye teen parameter leta hai ek jo file copy krna hai uska rename and path jo file me hame file copy krna hai or uska folder ke ander kis name ka file banega and ek error handle krne ka liye function leta hai

// fs.copyFile("hello ji","./copy/newCopyFile.txt",function(err){

//     if(err)console.error(err)
//     else console.log("done baby")

// })

// unlink => ye do para meter leta hai  or ek jo file ko delete krna hai or ek function leta hai jo hme error handle krna hai

// fs.unlink("hello ji",function(err){
//     if(err)console.error(err)
//     else console.log("file deleted successfully")
//     })

// rm ye bhi tin para leta hai first jise remove krna hai sencond ek object
//{recursive:true} ye dena must hai and third ek function error handle karne ka lye

// fs.rm("./index.html",{recursive:true},function(err){
//     if(err) console.error(err)

//      else console.log("removed")
// })


const http = require("http");


const server = http.createServer(function(req,res){
  res.end("hello world") 
  
})




server.listen(5000)




