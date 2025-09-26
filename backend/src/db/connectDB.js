import mongoose from "mongoose";
export const connectDB=async(req,res)=>{
    try {
        const connectData=await mongoose.connect(`${process.env.MONGODB_URL}`)
        console.log("The database host is :",connectData.connection.host);
    } catch (error) {
        console.log(error);
        console.log("Connection Failed");
    }   
}