const mongoose = require("mongoose");
const courseSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    credits: { type: Number, required: true, min: 1 },
    instructor: { type: String, required: true },
    schedule: { type: String, required: true },
    capacity: { type: Number, required: true, min: 1 },
    enrolledCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);
module.exports = mongoose.model("Course", courseSchema);
