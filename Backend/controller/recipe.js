const { request } = require("express");
const recipe=require("../model/recipe");
class recipeController{

async getAllRecipes(req,res){
   try{
    const data = await recipe.find({});
    return res.status(200).json({message:"Data Fetched Sucessfully" ,data});
   }catch(error){
      res.status(500).json({message:"Internal Server Error "})
   }
    
  
}

async getRecipe(req,res){
   try{
   const id = req.params.id;
   console.log(id);
   const data = await recipe.findById(id).lean();
   if(!data){
      res.status(404).json({message:"Data not found"})
   }
   console.log("data"+data);
   return res.status(200).json({messgae:"Fetched Sucessfully",data})
   }catch(error){
      res.status(500).json({message:"internal Server error"})
   }

}

async createRecipe(req,res){
try{
  const {time,instruction,ingredient,title} = req.body;
 // console.log("data inside the "+req.body)
  if(!time || !instruction || !ingredient || !title){
   res.status(400).json({message:"All Field Reqiured"})
  }
  const data = await recipe.create({time,instruction,ingredient,title})
  res.status(200).json({message:"Recipe added sucessfully" ,data})
}catch(error){
   res.status(500).json({message:"internal server Error"})
}
}

async updateRecipe(req,res){
   const {title,ingredient,instruction,time}=req.body;
   const id = req.params.id;
   console.log("id"+id);
   const data = await recipe.findById(id);
   if(data){
 await recipe.findByIdAndUpdate(id,{title,ingredient,instruction,time});
   }
   else{
      res.status(404).json({message:"Wrong id Passed"})
   }
   return res.status(200).json({title,ingredient,instruction,time})


}

deleteRecipe(req,res){
    
}


}


module.exports = new  recipeController();