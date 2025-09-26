import asyncHandler from 'express-async-handler'
import {User} from '../models/user.model.js'

export const getAllUsersController=asyncHandler(async(req,res)=>{

})

export const getUserByIdController=asyncHandler(async(req,res)=>{

})
//update: only name and password and not the email
export const updateUserController=asyncHandler(async(re,res)=>{

})

// DELETE /api/users/:id
// Access: Admin only
export const deleteUserController=asyncHandler(async(req,res)=>{

})