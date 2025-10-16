const { log } = require('console')
const express=require('express')
const fs= require('fs')
const path =require('path')
const app=express()


app.set('view engine','ejs') //ejs - embedded javascript
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,"public")))

app.get('/',(req,res)=>{
    fs.readdir("./files",(err,files)=>{
        // console.log(files)
        res.render('index',{files:files})
    })
})
app.post('/create',(req,res)=>{
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.details,(err)=>{
        res.redirect('/')
    })
//   console.log(req.body.details)
})

app.get("/files/:filename",(req,res)=>{
    fs.readFile(`./files/${req.params.filename}`,'utf-8',(err,data)=>{

        res.render("show",{title:req.params.filename,data})
    })
})
app.get("/edit/:filename",(req,res)=>{
  res.render('edit',{title:req.params.filename})
})

app.post("/edit",(req,res)=>{
    fs.rename(`./files/${req.body.old}`,`./files/${req.body.new}.txt`,(err)=>{
        res.redirect('/')
    })
})
app.listen(3000,()=>{
    console.log("listening at 3000")
})






