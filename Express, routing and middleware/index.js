const express=require('express')
const app = express()

app.use((req, res, next)=>{
    console.log("middleware ")
    next()
})

app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/profile', (req, res) => {
  res.send('hello user')
})

app.listen(3000 ,()=> console.log("started at 3000"))