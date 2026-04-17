const mongoose=require("mongoose");
const Schema= mongoose.Schema;
const passportLocalMongoose=require("passport-local-mongoose");

const userSchema=new Schema({

    email:{
        type:String,
        required:true,
    },
});
//we use passportLocalMongoose as a plugin because it automatically implenments the username with salt and hashing,and also hased password with salt.
userSchema.plugin(passportLocalMongoose);

module.exports=mongoose.model("User",userSchema);
