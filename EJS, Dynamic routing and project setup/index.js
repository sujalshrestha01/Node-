const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); //alwasy use extended true : supports nested objects and complex data
app.use(express.static(path.join(__dirname, "public"))); //__dirname-current directory can also be used as process.cwd()
app.set("view engine", "ejs");

app.get("/",(req,res)=>{
    const message='params'
    res.render('index',{message})
})

app.get("/profile/:username", (req, res) => {
  res.send(req.params.username);
});

app.get("/author/:username/:age",(req,res)=>{
    res.send(`welcome, ${req.params.username} | age : ${req.params.age}`)
})

app.listen(3000, () => {
  console.log("listening on 3000");
});
