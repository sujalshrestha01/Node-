const express= require('express')
const app=express()
const userModel=require('./usermodel')


app.get('/',(req,res)=>{
    res.send('welcome')
})

app.get('/create',async (req,res)=>{
   const createdUser=await userModel.create({
        name:'sujal',
        email:'sujal1@gmail.com',
        username:'sujal'
    })
    res.send(createdUser)
})
app.get('/update',async (req,res)=>{
    const updated=await userModel.findOneAndUpdate({username:'sujal'},{name:'sujal shrestha'},{new:true})
    res.send(updated)
})
app.get('/read',async (req,res)=>{
    const updated=await userModel.find( )
    res.send(updated)
})
app.get('/delete',async (req,res)=>{
    const deleted=await userModel.findOneAndDelete({username:'sujal'} )
    res.send(deleted)
})

app.listen(3000,()=>{
    console.log("listening at 3000")
})