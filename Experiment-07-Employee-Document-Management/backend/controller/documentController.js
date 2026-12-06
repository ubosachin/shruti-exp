const fs = require("fs");
const path = require("path");
const Document = require("../models/Document");
const { UPLOAD_DIR } = require("../middleware/upload");

exports.uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Please attach a document file" });
    }
    const title = (req.body.title || req.file.originalname).trim();
    const category = req.body.category || "Other";
    const doc = await Document.create({
      title,
      category,
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype,
      sizeBytes: req.file.size,
      uploadedBy: req.employee.id
    });
    const populated = await doc.populate("uploadedBy", "name employeeCode department");
    return res.status(201).json({ success: true, message: "Document uploaded securely", data: populated });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.getDocuments = async (req, res) => {
  try {
    const { search = "", category } = req.query;
    const filter = { uploadedBy: req.employee.id };
    if (category && category !== "All") filter.category = category;
    if (search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [{ title: regex }, { originalName: regex }];
    }
    const documents = await Document.find(filter)
      .populate("uploadedBy", "name employeeCode department")
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: documents.length, data: documents });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.downloadDocument = async (req, res) => {
  try {
    const doc = await Document.findOne({ _id: req.params.id, uploadedBy: req.employee.id });
    if (!doc) return res.status(404).json({ success: false, message: "Document not found" });
    const fullPath = path.resolve(UPLOAD_DIR, doc.storedName);
    if (!fullPath.startsWith(UPLOAD_DIR + path.sep) || !fs.existsSync(fullPath)) {
      return res.status(404).json({ success: false, message: "File missing on disk" });
    }
    return res.download(fullPath, doc.originalName, { dotfiles: "allow" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findOneAndDelete({ _id: req.params.id, uploadedBy: req.employee.id });
    if (!doc) return res.status(404).json({ success: false, message: "Document not found" });
    const fullPath = path.resolve(UPLOAD_DIR, doc.storedName);
    if (fullPath.startsWith(UPLOAD_DIR + path.sep) && fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
    return res.status(200).json({ success: true, message: "Document deleted" });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
