import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Mongoose connected successfully");
  } catch (error) {
    console.error("Error Connecting the Mongoose", error);
    process.exit(1); // exit 1 means the failure
  }
};
