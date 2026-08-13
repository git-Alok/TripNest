if(process.env.NODE_ENV != "production"){
    require('dotenv').config()
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require('ejs-mate');
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport  = require("passport");
const localStrategy = require("passport-local");
const User = require("./model/user.js");
const userRouter = require("./routes/user.js");
const {isLoggedin,isOwner,validateReview,validateListing,isAuthor} = require("./middleware.js");
const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";
const dburl = process.env.ATLASDB_URL;
// const dburl = "mongodb://127.0.0.1:27017/homesite";

main().then(()=>{
    console.log("Connected to DB");
}).catch((err)=>{
    console.log(err);
})

async function main() {
  try {
    await mongoose.connect(dburl);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
}


const store = MongoStore.create({
    mongoUrl : dburl,
    crypto : {
        secret : process.env.SECRET,
    },
    touchAfter : 24*3600
})


