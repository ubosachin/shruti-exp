const Book = require("../models/Book");

exports.createBook = async (req, res, next) => {
  try {
    const { title, author, isbn, category, totalCopies } = req.body;
    if (!title || !author || !isbn || !category || totalCopies === undefined) {
      return res.status(400).json({ success: false, message: "All book fields are required" });
    }
    const copies = Number(totalCopies);
    if (!Number.isInteger(copies) || copies < 1) {
      return res.status(400).json({ success: false, message: "totalCopies must be a positive integer" });
    }
    const existing = await Book.findOne({ isbn });
    if (existing) {
      return res.status(409).json({ success: false, message: "A book with this ISBN already exists" });
    }
    const book = await Book.create({
      title,
      author,
      isbn,
      category,
      totalCopies: copies,
      availableCopies: copies
    });
    return res.status(201).json({ success: true, message: "Book added to library catalog", data: book });
  } catch (err) {
    next(err);
  }
};

exports.getBooks = async (req, res, next) => {
  try {
    const { search = "", category, page = 1, limit = 10 } = req.query;
    const query = {};
    if (category) query.category = category;
    if (search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [{ title: regex }, { author: regex }, { isbn: regex }];
    }
    const pageNum = Math.max(1, Number(page));
    const pageLimit = Math.min(50, Math.max(1, Number(limit)));
    const skip = (pageNum - 1) * pageLimit;
    const [books, total] = await Promise.all([
      Book.find(query).sort({ createdAt: -1 }).skip(skip).limit(pageLimit),
      Book.countDocuments(query)
    ]);
    return res.status(200).json({ success: true, total, page: pageNum, data: books });
  } catch (err) {
    next(err);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, message: "Book not found" });
    return res.status(200).json({ success: true, data: book });
  } catch (err) {
    next(err);
  }
};

exports.updateBook = async (req, res, next) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ success: false, message: "Book not found" });
    return res.status(200).json({ success: true, message: "Book updated", data: updated });
  } catch (err) {
    next(err);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Book not found" });
    return res.status(200).json({ success: true, message: "Book deleted" });
  } catch (err) {
    next(err);
  }
};
