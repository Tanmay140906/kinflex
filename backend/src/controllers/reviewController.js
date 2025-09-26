
import asyncHandler from 'express-async-handler'

// Access: Public
export const getAllReviewsController = asyncHandler(async (req, res) => {});

// Access: Public
export const getReviewByIdController = asyncHandler(async (req, res) => {});

// Access: Customer
export const createReviewController = asyncHandler(async (req, res) => {});


// Access: Customer (only their own review)
export const deleteReviewController = asyncHandler(async (req, res) => {});
