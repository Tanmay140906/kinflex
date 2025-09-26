import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import {errorHandler} from './middleware/errorHandler.js'
import { connectDB } from './db/connectDB.js';
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import menuItemRoutes from './routes/menuItemRoutes.js'
import paymentRoutes from './routes/paymentRoutes.js'
import chefRoutes from './routes/chefRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'
dotenv.config();

const app= express();

const PORT=process.env.PORT||5000;
connectDB();
app.use(cors());
app.use(express.json());
app.use(errorHandler);
app.use(express.urlencoded({ extended: true }));


app.use("/api/users",authRoutes)//for mounting the routes 
app.use("/api/users",userRoutes) 
app.use("api/carts",cartRoutes)
app.use("api/orders",orderRoutes)
app.use("api/menuItem",menuItemRoutes)
app.use("api/payments",paymentRoutes)
app.use("api/reviews",reviewRoutes)
app.use("api/categories",categoryRoutes)
app.use("api/chefs",chefRoutes)



app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})

