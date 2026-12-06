const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const SECRET = process.env.JWT_SECRET || "libratrack_prod_secret_2026";
const sign = (u) => jwt.sign({ id: u._id, email: u.email, role: u.role }, SECRET, { expiresIn: "24h" });

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, admissionNo } = req.body;
    const exists = await User.findOne({ email: (email || "").toLowerCase() });
    if (exists) return res.status(409).json({ success: false, message: "Email already registered" });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: email.toLowerCase(), password: hash, role: "student", admissionNo });
    return res.status(201).json({
      success: true,
      token: sign(user),
      user: { id: user._id, name: user.name, email: user.email, admissionNo: user.admissionNo, role: user.role }
    });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    if (!user || !(await bcrypt.compare(password || "", user.password))) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    return res.status(200).json({
      success: true,
      token: sign(user),
      user: { id: user._id, name: user.name, email: user.email, admissionNo: user.admissionNo, role: user.role }
    });
  } catch (err) { next(err); }
};
