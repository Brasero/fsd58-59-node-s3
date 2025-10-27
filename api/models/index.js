import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

const mongoURI = process.env.MONGODB_URL || "mongodb://localhost:27017/mydatabase";
mongoose.connect(mongoURI).then(
 () => {
	 console.log("Connected to DB")
 },
 (reason) => {
	 console.log("Error connecting to DB: " + reason)
 }
)

export default mongoose;