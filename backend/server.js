import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { configDotenv } from "dotenv";
import { connectToDatabase } from "./config/db.js";
import rateLimiter from "./middlewares/rateLimiter.js";
import cors from "cors";

configDotenv(); // Load environment variables from .env file

const app = express();
app.use(express.json());
app.use(cors({
  origin: "*" // Allow requests from any origin
})); // Enable CORS for all routes
app.use(rateLimiter);
app.use(notesRoutes);

// Start the server after connecting to the database
connectToDatabase().then(() => {
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}).catch((error) => {
  console.error("Failed to connect to the database:", error);
});