const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const User=require("../models/user.js");
const passport =require("passport");
const {savedRedirectUrl}=require("../middleware.js");
const usercontroller=require("../controllers/users.js")

////signup form ////signupn post route
router.route("/signup")
.get(usercontroller.renderSignupForm)
.post(wrapAsync(usercontroller.signup));


//get ,post login
router.route("/login")
.get(usercontroller.renderLoginForm)
.post(
    savedRedirectUrl,
      passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash:true,
      }),
        usercontroller.Login
    );
    

//logout route
router.get("/logout",usercontroller.logout);



module.exports=router;