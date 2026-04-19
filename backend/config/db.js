import mongoose from 'mongoose';

const connectToDatabase = async () => {
  try {
    console.log("Connecting to DB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ DB connection failed:", error.message);
  }
};

export { connectToDatabase };