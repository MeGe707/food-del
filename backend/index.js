import express from 'express';
import cors from 'cors';
import e from 'cors';
import connectDB  from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import cartRouter from './routes/cartRoute.js';
import 'dotenv/config';
import orderRouter from './routes/orderRoute.js';

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

connectDB();

//api endpoints
app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter); // Assuming order routes are in cartRouter

app.get("/", (req,res)=>{
    res.send("Welcome to the backend server!");
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})



//mongodb+srv://mehmet0707gul:123456@cluster0.rfab6.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/test5