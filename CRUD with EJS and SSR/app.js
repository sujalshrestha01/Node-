const express =require('express')
const app=express()
const path =require('path')
const userModel=require('./models/usermodel.js')
const usermodel = require('../CRUD operation with MongoDB/usermodel.js')
// import { User } from './models/user.model.js'

app.set("view engine","ejs")
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))

app.get('/',(req,res)=>{
    res.render('index')
})

app.get('/read',async (req,res)=>{
    let users =await userModel.find()
    res.render('read',{users})
})
app.post('/create',async (req,res)=>{
    let {name,email,imageUrl}=req.body
    let created=await userModel.create({
        name,
        email,
        image:imageUrl
    })
    // res.send(created)
    res.redirect('/')
})

app.get('/delete/:userId',async (req,res)=>{
 let users=  await userModel.findOneAndDelete({_id:req.params.userId})
 res.redirect('/read')
})


app.listen(3000)