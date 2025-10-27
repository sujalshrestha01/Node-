const express=require('express')
const app=express()
const userModel=require('./models/user')
const postModel=require('./models/post')

app.get('/',(req,res)=>{
    res.send('hey')
})

app.get('/create',async (req,res)=>{
    let userCreate= await userModel.create({
        username:'sujal',
        email:'s@gmail.com',
        age:2
    })
    res.send(userCreate)
})
app.get('/post/create',async (req,res)=>{
      let post= await postModel.create({
            postdata:"learning backend",
            user:'68fed303fdcbf6b431004148'
        })
      let user= await userModel.findOne({_id:'68fed303fdcbf6b431004148'})
      user.posts.push(post._id)
      user.save()
      res.send({post,user})

})

app.listen(3000)