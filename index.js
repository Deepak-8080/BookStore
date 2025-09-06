import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import booksRoute from "./routes/booksRoute.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) => res.send("📚 Welcome to Bookstore API"));
app.use("/books", booksRoute);

// Connect to DB & Start server
const PORT = process.env.PORT || 5555;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
});