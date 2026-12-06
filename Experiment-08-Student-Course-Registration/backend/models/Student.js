const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    admissionNo: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    section: { type: String, default: "52" },
    semester: { type: Number, default: 7 }
  },
  { timestamps: true }
);
module.exports = mongoose.model("Student", studentSchema);
