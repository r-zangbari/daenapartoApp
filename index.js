const express = require("express");
const session = require("express-session");
const router = require('./src/routes/index');
require("dotenv").config();
const app = express();
const path = require("path");
const cookieParser = require("cookie-parser");
const homeRouter = require('./src/routes/pages');
const passport = require("passport");
app.use(cookieParser());


require('./startup/config')(app,express,path);

require('./startup/db')();

require('./startup/logging')();

require("./startup/passport");

// session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

// passport
app.use(passport.initialize());
app.use(passport.session());

// مسیر اصلی
app.use("/", router , homeRouter);



const port = process.env.PORT || 3000;
app.listen(port , ()=>{
    console.log(`app run on http://localhost:${port}`);
});
