const Member = require("../models/Member");

exports.createMember = async (req, res, next) => {
  try {
    const { name, email, admissionNo, department } = req.body;
    if (!name || !email || !admissionNo) {
      return res.status(400).json({ success: false, message: "name, email, and admissionNo are required" });
    }
    const existing = await Member.findOne({ $or: [{ email: email.toLowerCase() }, { admissionNo }] });
    if (existing) {
      return res.status(409).json({ success: false, message: "Member already registered" });
    }
    const member = await Member.create({ name, email, admissionNo, department });
    return res.status(201).json({ success: true, message: "Library member registered", data: member });
  } catch (err) {
    next(err);
  }
};

exports.getMembers = async (req, res, next) => {
  try {
    const query = req.query.department ? { department: req.query.department } : {};
    const members = await Member.find(query).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: members.length, data: members });
  } catch (err) {
    next(err);
  }
};

exports.getMemberById = async (req, res, next) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });
    return res.status(200).json({ success: true, data: member });
  } catch (err) {
    next(err);
  }
};
