const mongoose = require("mongoose");

const recipeSchema = mongoose.Schema({
 title:{
    type:String,
    required:true
 },
  ingredient:{
    type:String,
    required:true
 },

  instruction:{
    type:String,
    required:true
 },
  time:{
    type:String,
    required:true
 },
  coverImage:{
    type:String,
   
 }

},{timestamp:true});


module.exports= mongoose.model("Recipe",recipeSchema);