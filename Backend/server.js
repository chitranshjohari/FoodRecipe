const express = require("express");
const app = express();
const cors= require('cors');
require("dotenv").config();
const router = require("./router/recipeRoute");
const userRouter =require("./router/userRoutes");
const dbconnections =require("./config/connection");
app.use(cors());
dbconnections();
app.use(express.json())
app.use('/recipe',router);
app.use('/user',userRouter);

app.listen(process.env.PORT,()=>console.log(`Server is running in port ${process.env.PORT}`));
