import asyncHandler from 'express-async-handler'
import {User} from '../models/user.model.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const registerController=asyncHandler(async(req,res)=>{
    const {name,email,password}= req.body;
    if(!name || !email || !password){
        throw new Error("ALL 3 FEILDS ARE MANDATORY!")
    }
    const user= {name,email,password};
    const isAlreadyThere=await User.findOne({email});
    if(isAlreadyThere){
        res.status(402);
        throw new Error("User Already Exists! Please Login to Continue.");
    }

    const hashedPass=bcrypt.hash(password,process.env.SALT_ROUNDS);
    const userData=await User.create({
        name:user.name,
        email:user.email,
        password:hashedPass,
    })

    res.status(201);
    res.send(userData);

})

export const loginController=asyncHandler(async(req,res)=>{
    const {email,password}=req.body;
    if(!email || !password){
        throw new Error("Please Enter your email and password...")
    }
    const user=await User.findOne({email});
    if(!user){
        throw new Error("You haven't been registered yet!");
    }
    const correctUser=await bcrypt.compare(password,user.password);
    if(!correctUser){
        throw new Error("Invalid Credentials!");
    }
    const token=jwt.sign(
        {
            id: user._id,
            role:user.role,
        },
        process.env.ACCESS_TOKEN_SECRET_KEY,
        {expiresIn: '2d'}
    )

    return res.status(201).json({
        message:"Login was succesful!",
        token
    });

})
//this will return the info of the current user and that we will use while showing the profile of the user.
export const currentController=asyncHandler(async(req,res)=>{
})