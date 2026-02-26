const userSchema =require('../model/useSchema');
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");
class user{
 getuser=async (req,res)=>{
    const id = req.params.id;
    console.log("id "+id);
    const data = await userSchema.findById(id);
    if(data){
        return res.status(200).json({data});
    }
 }

 signup=async(req,res)=>{
    try{
        const {email, password} = req.body;
        const hashedpassword = await bcrypt.hash(password,10);
        console.log("hashedpassword"+hashedpassword);
        const token  = jwt.sign({email,password},process.env.secretKey);
        const data  = userSchema.create({email,password:hashedpassword})
        return res.status(200).json({data,token});

    }catch(error){
        console.log("err0r")
        res.status(500).json({message:"Internal Server Error"});
    }
 }

 login = async(req,res)=>{
      const {email, password} = req.body;
      const data = await userSchema.findOne({email});
      if(!data) res.status(404).json({message:"USer not found"});
      if(bcrypt.compare(password,data.password)){
       const token = jwt.sign({email,password},process.env.secretKey);
       return res.status(200).json({data,token});

      }else{
        res.status(402).json({message:"bad request"})
      }

 }






}

module.exports = new user();