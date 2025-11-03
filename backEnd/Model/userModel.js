import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    userName:{type:String,required:true},
    hashedPassword:{type:String,required:true},
    email:{type:String,required:true},
    phone:{type:Number,required:true},
    isBlocked:{type:Boolean,default:false},
    image:{type:String},
    createdAt:{type:Date},
    updatedAt:{type:Date},
})

export default mongoose.model("User",userSchema)