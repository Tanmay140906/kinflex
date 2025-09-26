import mongoose from 'mongoose'

const chefSchema= new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please Enter your name"]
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
        required:true,
        unique:true,
    },
    address:{
        type:String,
    },
    isAvailable:{
        type:Boolean,
        required:true,
    },
    role: 'chef',
},{timestamps:true})

export const Chef=mongoose.model("Chef",chefSchema);