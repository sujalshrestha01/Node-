const express=require('express')
const app = express()

app.use((req, res, next)=>{
    console.log("middleware ")
    next()
})

app.get('/', (req, res) => {
  res.send('Hello World')
})
app.get('/profile', (req, res,next) => {
  return next(new Error('no such routes') ) // prints in console
})
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!') // shows in web
})


app.listen(3000 ,()=> console.log("started at 3000"))