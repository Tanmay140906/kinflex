import mongoose from 'mongoose'

const paymentSchema= new mongoose.Schema({

},{timestamps:true})

export const Payment=mongoose.model("Payment",paymentSchema);
//NEED TO WRITE IT