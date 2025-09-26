import mongoose from 'mongoose'

const cartSchema= new mongoose.Schema({
    user_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",
    },
    order:[
        {
            menuItem:{
                type:mongoose.Schema.Types.ObjectId,
                required:true,
                ref:"MenuItem",
            },
            quantity:{
                type:Number,
                required:true,
                default:1,
            },
        }
    ]
    
},{timestamps:true})

cartSchema.index({ user_id: 1 });

//MongoDB must scan 100,000 documents one by one to find matching user_id.
//if we are having proper indexing:
//MongoDB jumps directly to the place where user_id matches and fetches in milliseconds.

export const Cart=mongoose.model("Cart",cartSchema);