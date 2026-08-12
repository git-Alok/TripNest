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

