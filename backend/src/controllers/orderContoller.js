import asyncHandler from 'express-async-handler'

// Access: Admin & Customer (filtered based on role)
export const getAllOrdersController = asyncHandler(async (req, res) => {});

// Access: Admin & Customer
export const getOrderByIdController = asyncHandler(async (req, res) => {});

// Access: Customer
export const createOrderController = asyncHandler(async (req, res) => {});

// Access: Admin & Chef
export const updateOrderStatusController = asyncHandler(async (req, res) => {});

// Access: Customer
export const cancelOrderController = asyncHandler(async (req, res) => {});
