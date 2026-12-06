const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

exports.issueBook = async (req, res, next) => {
  try {
    const { bookId } = req.body;
    if (!bookId) return res.status(400).json({ success: false, message: "bookId is required" });
    const active = await Borrow.findOne({ user: req.user.id, book: bookId, status: "issued" });
    if (active) return res.status(409).json({ success: false, message: "You already have this book issued" });
    const updatedBook = await Book.findOneAndUpdate(
      { _id: bookId, availableCopies: { $gt: 0 } },
      { $inc: { availableCopies: -1 } },
      { new: true }
    );
    if (!updatedBook) {
      const exists = await Book.findById(bookId);
      if (!exists) return res.status(404).json({ success: false, message: "Book not found" });
      return res.status(400).json({ success: false, message: "No copies available right now" });
    }
    const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
    const borrow = await Borrow.create({ user: req.user.id, book: bookId, dueDate });
    const populated = await borrow.populate("book", "title author isbn category");
    return res.status(201).json({ success: true, message: "Book issued for 14 days", data: populated });
  } catch (err) { next(err); }
};

exports.returnBook = async (req, res, next) => {
  try {
    const borrow = await Borrow.findOne({ _id: req.params.id, user: req.user.id });
    if (!borrow) return res.status(404).json({ success: false, message: "Borrow record not found" });
    if (borrow.status === "returned") return res.status(400).json({ success: false, message: "Book already returned" });
    borrow.status = "returned";
    borrow.returnedAt = new Date();
    await borrow.save();
    await Book.findByIdAndUpdate(borrow.book, { $inc: { availableCopies: 1 } });
    return res.status(200).json({ success: true, message: "Book returned successfully", data: borrow });
  } catch (err) { next(err); }
};

exports.getMyBorrows = async (req, res, next) => {
  try {
    const borrows = await Borrow.find({ user: req.user.id }).populate("book", "title author isbn category").sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: borrows.length, data: borrows });
  } catch (err) { next(err); }
};
