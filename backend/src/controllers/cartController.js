import asyncHandler from 'express-async-handler'
import  {Cart} from '../models/cart.model.js'
// Access: admin
export const getAllCartsController = asyncHandler(async (req, res) => {
    const CartsData= await Cart.find();
    res.status(200).json(CartsData);
});

// Access: Customer
export const getCartByIdController = asyncHandler(async (req, res) => {
    const CartData= await Cart.findById(req.params.id);
    if(!CartData){
        throw new Error("Inavlid CartId mentioned!");
    }
    res.status(200).json(CartData);
});

// Access: Customer
export const addToCartController = asyncHandler(async (req, res) => {
    const cart=req.body;
});


// Access: Customer
export const removeFromCartController = asyncHandler(async (req, res) => {});

// Access: Internal (called after order is placed)
export const clearCartOnOrderController = asyncHandler(async (req, res) => {});
