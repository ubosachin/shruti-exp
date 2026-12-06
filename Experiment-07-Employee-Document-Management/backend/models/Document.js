const mongoose = require("mongoose");
const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: ["Identity", "Offer Letter", "Tax & Payroll", "Certificate", "Other"], default: "Other" },
    originalName: { type: String, required: true },
    storedName: { type: String, required: true },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true }
  },
  { timestamps: true }
);
module.exports = mongoose.model("Document", documentSchema);
