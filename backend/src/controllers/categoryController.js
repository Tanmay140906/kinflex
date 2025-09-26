import asyncHandler from 'express-async-handler'

// Access: Public
export const getAllCategoriesController = asyncHandler(async (req, res) => {});

// Access: Public
export const getCategoryByIdController = asyncHandler(async (req, res) => {});

// Access: Admin only
export const createCategoryController = asyncHandler(async (req, res) => {});

// Access: Admin only
export const updateCategoryController = asyncHandler(async (req, res) => {});

// Access: Admin only
export const deleteCategoryController = asyncHandler(async (req, res) => {});
