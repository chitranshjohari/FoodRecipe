const mongoose = require('mongoose')

const connectDb=()=>{
    mongoose.connect(process.env.DbString).then(()=>console.log("mongoDb is connected"))
}

module.exports=connectDb;