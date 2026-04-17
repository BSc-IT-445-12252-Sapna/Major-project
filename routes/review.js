const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js");
const Reviewcontroller=require("../controllers/reviews.js");


//post Review Route
router.post("/", isLoggedIn,validateReview,wrapAsync(Reviewcontroller.createReview));
  
  //Delete  review Route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(Reviewcontroller.destroyReview));
    
module.exports=router;