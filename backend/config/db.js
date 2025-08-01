import mongoose from "mongoose";

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://mehmet0707gul:12345@cluster0.rfab6.mongodb.net/food-del").then(() => {console.log("DB Connected")})
    .catch((err) => {console.log(err)});
}

export default connectDB