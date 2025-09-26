import mongoose from 'mongoose'

const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please Enter your Username"]
    },
    email:{
        type:String,
        required:[true,"Please Enter your email"],
        unique:true,
    },
    password:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        sparse:true,
        unique:true,
    },
    role: {
        type:String,
        enum:['customer','chef','admin'],
        default:'customer'
    },
    address:{
        type:String,
    }
},{timestamps:true})

export const User=mongoose.model("User",userSchema);