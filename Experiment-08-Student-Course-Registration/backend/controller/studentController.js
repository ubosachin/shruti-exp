const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");
const SECRET = process.env.JWT_SECRET || "exp08_secret_2026";
const sign = (s) => jwt.sign({ id: s._id, admissionNo: s.admissionNo, email: s.email }, SECRET, { expiresIn: "4h" });

exports.registerStudent = async (req, res) => {
  try {
    const { name, admissionNo, email, password, section, semester } = req.body;
    const exists = await Student.findOne({ $or: [{ email: email.toLowerCase() }, { admissionNo }] });
    if (exists) return res.status(409).json({ success: false, message: "Student already registered" });
    const hash = await bcrypt.hash(password, 10);
    const student = await Student.create({ name, admissionNo, email: email.toLowerCase(), password: hash, section, semester });
    return res.status(201).json({
      success: true,
      token: sign(student),
      student: { id: student._id, name: student.name, admissionNo: student.admissionNo, email: student.email, section: student.section, semester: student.semester }
    });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await Student.findOne({ email: (email || "").toLowerCase() });
    if (!student || !(await bcrypt.compare(password || "", student.password))) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    return res.status(200).json({
      success: true,
      token: sign(student),
      student: { id: student._id, name: student.name, admissionNo: student.admissionNo, email: student.email, section: student.section, semester: student.semester }
    });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};
