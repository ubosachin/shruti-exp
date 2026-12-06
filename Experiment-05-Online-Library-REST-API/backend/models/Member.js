const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    admissionNo: { type: String, required: true, unique: true, trim: true },
    department: { type: String, default: "CSE", trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
