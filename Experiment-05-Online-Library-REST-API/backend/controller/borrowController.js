const Book = require("../models/Book");
const Member = require("../models/Member");
const BorrowRecord = require("../models/BorrowRecord");

exports.issueBook = async (req, res, next) => {
  try {
    const { bookId, memberId, days = 14 } = req.body;
    if (!bookId || !memberId) {
      return res.status(400).json({ success: false, message: "bookId and memberId are required" });
    }
    const member = await Member.findById(memberId);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });

    const activeBorrow = await BorrowRecord.findOne({ book: bookId, member: memberId, status: "issued" });
    if (activeBorrow) {
      return res.status(409).json({ success: false, message: "Member already has an active borrow for this book" });
    }

    const updatedBook = await Book.findOneAndUpdate(
      { _id: bookId, availableCopies: { $gt: 0 } },
      { $inc: { availableCopies: -1 } },
      { new: true }
    );
    if (!updatedBook) {
      const exists = await Book.findById(bookId);
      if (!exists) return res.status(404).json({ success: false, message: "Book not found" });
      return res.status(400).json({ success: false, message: "No available copies left to issue" });
    }

    const dueDate = new Date(Date.now() + Number(days) * 24 * 60 * 60 * 1000);
    const record = await BorrowRecord.create({ book: bookId, member: memberId, dueDate });
    const populated = await record.populate([
      { path: "book", select: "title isbn availableCopies" },
      { path: "member", select: "name admissionNo" }
    ]);
    return res.status(201).json({ success: true, message: "Book issued successfully", data: populated });
  } catch (err) {
    next(err);
  }
};

exports.returnBook = async (req, res, next) => {
  try {
    const record = await BorrowRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ success: false, message: "Borrow record not found" });
    if (record.status === "returned") {
      return res.status(400).json({ success: false, message: "Book has already been returned" });
    }
    record.status = "returned";
    record.returnedAt = new Date();
    await record.save();
    await Book.findByIdAndUpdate(record.book, { $inc: { availableCopies: 1 } });
    return res.status(200).json({ success: true, message: "Book returned successfully", data: record });
  } catch (err) {
    next(err);
  }
};

exports.getBorrowRecords = async (req, res, next) => {
  try {
    const query = req.query.status ? { status: req.query.status } : {};
    const records = await BorrowRecord.find(query)
      .populate("book", "title isbn")
      .populate("member", "name admissionNo")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: records.length, data: records });
  } catch (err) {
    next(err);
  }
};
