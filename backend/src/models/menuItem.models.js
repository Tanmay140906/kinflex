import mongoose from 'mongoose'

const menuItemSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true,
    },
    price:{
        type: Number,
        required:true
    } ,
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
    },
    isAvailable:{
        type: Boolean,
        required:true,
    },
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    image:{
        type:Image,
    }
},{timestamps:true})

export const MenuItem=mongoose.model("MenuItem",menuItemSchema);