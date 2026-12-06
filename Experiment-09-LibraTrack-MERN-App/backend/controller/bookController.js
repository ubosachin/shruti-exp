const Book = require("../models/Book");
exports.getBooks = async (req, res, next) => {
  try {
    const { search = "", category = "All" } = req.query;
    const query = {};
    if (category && category !== "All") query.category = category;
    if (search.trim()) {
      const rx = new RegExp(search.trim(), "i");
      query.$or = [{ title: rx }, { author: rx }, { isbn: rx }];
    }
    const books = await Book.find(query).sort({ title: 1 });
    return res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) { next(err); }
};
exports.addBook = async (req, res, next) => {
  try {
    const { title, author, isbn, category, totalCopies } = req.body;
    const book = await Book.create({ title, author, isbn, category, totalCopies, availableCopies: totalCopies });
    return res.status(201).json({ success: true, message: "Book added", data: book });
  } catch (err) { next(err); }
};
exports.deleteBook = async (req, res, next) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    return res.status(200).json({ success: true, message: "Book removed" });
  } catch (err) { next(err); }
};
