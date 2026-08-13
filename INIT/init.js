const mongoose = require("mongoose");
const listdata = require("./data.js")
const List = require("../model/listening.js");

require("dotenv").config();

const MONGO_URL = process.env.ATLASDB_URL;

main().then(()=>{
    console.log("Connected to DB");
}).catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async ()=>{
    await List.deleteMany({});
    listdata.data = listdata.data.map((obj)=>({...obj,owner:"6a68df848e4af34fadad0375"}));
    await List.insertMany(listdata.data);
    console.log(listdata.data);
}

initDB();