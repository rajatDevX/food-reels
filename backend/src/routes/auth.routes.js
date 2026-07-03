const express=require("express");
const router=express.Router();
const authCotroller=require("../controllers/auth.controller");



//user auth APIS
router.post("/user/register",authCotroller.registerUser);
router.post("/user/login",authCotroller.loginUser);
router.get("/user/logout",authCotroller.logoutUser);


//food partner auth APIS
router.post("/food-partner/register",authCotroller.registerFoodPartner);
router.post("/food-partner/login",authCotroller.loginFoodPartner);
router.get("/food-partner/logout",authCotroller.logoutFoodPartner);

module.exports=router;
