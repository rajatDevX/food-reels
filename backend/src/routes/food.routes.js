const express=require("express");
const multer=require("multer");
const foodController=require("../controllers/food.controller");
const authMiddleware=require("../middlewares/auth.middleware");

const router=express.Router();

const upload=multer({
    storage:multer.memoryStorage(),
})


/* POST /api/food
 * Create a new food item
 * Requires authentication as a food partner
 */
router.post("/",authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodController.createFood);

router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems);




module.exports=router;

