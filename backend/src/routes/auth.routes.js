const express=require("express");
const router=express.Router();
const authCotroller=require("../controllers/auth.controller");

router.post("/user/register",authCotroller.registerUser);
router.post("/user/login",authCotroller.loginUser);
router.get("/user/logout",authCotroller.logoutUser);

module.exports=router;
