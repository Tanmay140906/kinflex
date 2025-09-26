import mongoose from 'mongoose'

const categorySchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true,
    },
    description:{
        type:String,
        required:true,
    },
    menuItems:[
        {
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:"MenuItem"
        },
    ],

},{timestamps:true})

export const Category=mongoose.model("Category",categorySchema);