import asyncHandler from 'express-async-handler'

// Access: Public
export const getAllMenuItemsController = asyncHandler(async (req, res) => {});

// Access: Public
export const getMenuItemByIdController = asyncHandler(async (req, res) => {});

// Access: Admin only
export const createMenuItemController = asyncHandler(async (req, res) => {});

// Access: Chef & Admin (Chef can only update availability/description)
export const updateMenuItemController = asyncHandler(async (req, res) => {});

// Access: Admin only
export const deleteMenuItemController = asyncHandler(async (req, res) => {});
