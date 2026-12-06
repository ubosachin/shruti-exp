const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Employee = require("../models/Employee");
const SECRET = process.env.JWT_SECRET || "exp07_secret_2026";
const sign = (emp) => jwt.sign({ id: emp._id, email: emp.email, employeeCode: emp.employeeCode }, SECRET, { expiresIn: "4h" });

exports.register = async (req, res) => {
  try {
    const { name, email, password, department, employeeCode } = req.body;
    if (!name || !email || !password || !employeeCode) {
      return res.status(400).json({ success: false, message: "All employee fields are required" });
    }
    const exists = await Employee.findOne({ $or: [{ email: email.toLowerCase() }, { employeeCode }] });
    if (exists) return res.status(409).json({ success: false, message: "Employee already exists" });
    const hash = await bcrypt.hash(password, 10);
    const employee = await Employee.create({ name, email: email.toLowerCase(), password: hash, department, employeeCode });
    return res.status(201).json({
      success: true,
      token: sign(employee),
      employee: { id: employee._id, name: employee.name, email: employee.email, department: employee.department, employeeCode: employee.employeeCode }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const emp = await Employee.findOne({ email: (email || "").toLowerCase() });
    if (!emp || !(await bcrypt.compare(password || "", emp.password))) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }
    return res.status(200).json({
      success: true,
      token: sign(emp),
      employee: { id: emp._id, name: emp.name, email: emp.email, department: emp.department, employeeCode: emp.employeeCode }
    });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
