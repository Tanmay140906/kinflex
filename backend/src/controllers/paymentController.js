import asyncHandler from 'express-async-handler'


// Access: Admin
export const getAllPaymentsController = asyncHandler(async (req, res) => {});

// Access: Admin & Customer (filtered by order ownership)
export const getPaymentByOrderIdController = asyncHandler(async (req, res) => {});

// Access: Customer
export const initiatePaymentController = asyncHandler(async (req, res) => {});

// Access: Payment Gateway / Internal
export const confirmPaymentController = asyncHandler(async (req, res) => {});
