import { loginController,registerController,currentController } from "../controllers/authControllers.js";
import express from 'express'
const router=express.Router();

router.post("/register",registerController);
router.post("/login",loginController);
router.get("/current",currentController);



export default router;