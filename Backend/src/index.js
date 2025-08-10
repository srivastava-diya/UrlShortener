import express from "express";
import shortRoute from "./Routes/shortRoutes.js";
import redirectRoute from "./Routes/redirectionRoute.js"
import connectDB from "./config/db.js";
import dotenv from 'dotenv';

const app = express();

dotenv.config();
const PORT = process.env.PORT;

connectDB();

app.use(express.json());
app.use('/long' ,shortRoute);
app.use('/short' ,redirectRoute)

app.listen(PORT ,()=>{
    console.log(`App listening on Port ${PORT}`);
})