import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://karthikreddy:Ramadevi1432@cluster0.8jtc1w4.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}