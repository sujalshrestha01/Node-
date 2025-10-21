const cookieParser = require('cookie-parser')
const express=require('express')
const app=express()
const bcrypt =require('bcrypt')
const jwt =require('jsonwebtoken')
app.use(cookieParser())

//set and read cookie

// app.get('/',(req,res)=>{
//     res.cookie("name",'sujal')
//     res.send('done')
// })

// app.get("/read",(req,res)=>{
//     console.log(req.cookies)
//     res.send("reading")
// })

//bcrypt

// app.get('/',(req,res)=>{
//     bcrypt.genSalt(3, function(err, salt) {
//     bcrypt.hash('myPassword', salt, function(err, hash) {
//         console.log(hash)
//         res.send("hashed")
        
//     });
// });
// })

// bcrypt.compare("mypassword", '$2b$04$WpRKbcWAzelixBnGq3o72usrc16Uorjf1ckt4PcSo1VgUhkgMykh6', function(err, result) {
//     console.log(result)
// });

//jwt

// app.get('/',(req,res)=>{
//      let token=jwt.sign({email:'sujal@gmail.com'},'secretKey')
//      res.cookie('token',token)
//      res.send("done")
// })

// app.get('/read',(req,res)=>{
//     let token=req.cookies.token
//     let data=jwt.verify(token,'secretKey')
//     console.log(data)
//     res.send('see data on you console')
// })

app.listen(3000)