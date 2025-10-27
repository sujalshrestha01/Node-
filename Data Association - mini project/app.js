const express = require("express");
const app = express();
const userModel = require("./models/user");
const postModel = require("./models/post");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const isLoggedIn = (req, res, next) => {
  if (req.cookies.token == "") res.send("you must be logged in");
  else {
    let data = jwt.verify(req.cookies.token, "secretKey");
    req.user = data;
    next();
  }
};

app.get("/", (req, res) => {
  res.render("index");
});
app.post("/register", async (req, res) => {
  let { email, password, username, name, age } = req.body;

  let user = await userModel.findOne({ email });
  if (user) return res.status(500).send("user exits");

  bcrypt.genSalt(4, (err, salt) => {
    bcrypt.hash(req.body.password, salt, async (err, hash) => {
      let user = await userModel.create({
        username,
        email,
        age,
        name,
        password: hash,
      });
      let token = jwt.sign(
        { email: user.email, userid: user._id },
        "secretKey"
      );
      res.cookie("token", token);
      res.send("registered");
    });
  });
});

app.get("/login", (req, res) => {
  res.render("login");
});
app.post("/login", async (req, res) => {
  let { email, password } = req.body;
  let user = await userModel.findOne({ email });
  if (!user) return res.status(401).send("info doesnot match");
  bcrypt.compare(password, user.password, (err, result) => {
    if (result) {
      let token = jwt.sign(
        { email: user.email, userid: user._id },
        "secretKey"
      );
      res.cookie("token", token);
      res.send("login successful");
    } else res.redirect("/login");
  });
});

app.get("/logout", (req, res) => {
  res.cookie("token", "");
  res.redirect("/login");
});
app.get("/profile", isLoggedIn, (req, res) => {
    console.log(req.user)
  res.send("hello");
});

app.listen(3000);
