const mongoose = require("mongoose");
const borrowSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
    issuedAt: { type: Date, default: Date.now },
    dueDate: { type: Date, required: true },
    returnedAt: { type: Date, default: null },
    status: { type: String, enum: ["issued", "returned"], default: "issued" }
  },
  { timestamps: true }
);
module.exports = mongoose.model("Borrow", borrowSchema);
