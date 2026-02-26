const express = require("express");
const recipeController =require('../controller/recipe');

const router =express.Router();

router.get("/",recipeController.getAllRecipes)
router.get("/:id",recipeController.getRecipe);

router.post("/addRecipe",recipeController.createRecipe)
router.put("/updateRecipe/:id",recipeController.updateRecipe)
module.exports=router;