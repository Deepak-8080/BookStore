import express from "express";
import Book from "../models/bookModel.js";

const router = express.Router();

// ✅ Test Route
router.get("/", (req, res) => {
  res.send("Books API is working");
});

// ✅ POST - Add a new book
router.post("/add", async (req, res) => {
  const { title, author, genre, publishedDate } = req.body;

  try {
    const newBook = new Book({ title, author, genre, publishedDate });
    await newBook.save();
    res.status(201).json({ message: "Book added successfully", book: newBook });
  } catch (error) {
    res.status(400).json({ message: "Error adding book", error: error.message });
  }
});

export default router;