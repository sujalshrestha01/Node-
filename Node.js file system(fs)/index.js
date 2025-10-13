const fs = require("fs");
const http =require('http')

// fs.writeFile("example.txt", "Hello from Node.js!", (err) => {
//   if (err) console.log(err);
//   else console.log("File created and data written successfully!");
// });
// If example.txt doesn’t exist, it creates it.
// If it does exist, it overwrites the content.

// fs.appendFile("example.txt", "\nThis line was added later.", (err) => {
//   if (err) console.log(err);
//   else console.log("Content appended successfully!");
// });

// fs.readFile("example.txt", "utf8", (err, data) => {
//   if (err) console.log(err.message);
//   else console.log("File content:", data);
// });
// The "utf8" ensures you get readable text instead of a buffer.

// fs.unlink("example.txt", (err) => {
//   if (err) console.log(err);
//   else console.log("File deleted successfully!");
// });

// fs.rename("oldName.txt", "newName.txt", (err) => {
//   if (err) console.log(err);
//   else console.log("File renamed successfully!");
// });



// woking with folders

// fs.mkdir("myFolder", (err) => {
//   if (err) console.log(err);
//   else console.log("Folder created!");
// });

// fs.readdir("./myFolder", (err, files) => {
//   if (err) console.log(err);
//   else console.log("Files:", files);
// });

fs.rmdir("myFolder", (err) => {
  if (err) console.log(err);
  else console.log("Folder removed!");
});





// const server=http.createServer(function(req,res){
//     res.end("hello world")
// })

// server.listen(3000)