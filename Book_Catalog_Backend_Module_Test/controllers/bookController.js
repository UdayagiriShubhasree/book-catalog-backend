import Book from "../models/Book.js";

export const createBook = async (req, res) => {
  const book = await Book.create({ ...req.body, user: req.user._id });
  res.status(201).json(book);
};

export const getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

export const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
};

export const updateBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  Object.assign(book, req.body);
  const updated = await book.save();
  res.json(updated);
};

export const deleteBook = async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  await book.deleteOne();
  res.json({ message: "Book removed" });
};
