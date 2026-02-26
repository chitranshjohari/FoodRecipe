const express = require('express');
const router  = express.Router();
const usercontroller = require('../controller/user');
console.log("inside the user schemae")
router.get("/:id",usercontroller.getuser);
router.post("/login",usercontroller.login);
router.post("/signup",usercontroller.signup);

module.exports=router
