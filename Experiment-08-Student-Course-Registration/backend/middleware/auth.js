const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "exp08_secret_2026";
module.exports = (req, res, next) => {
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) return res.status(401).json({ success: false, message: "Unauthorized" });
  try {
    req.student = jwt.verify(auth.split(" ")[1], SECRET);
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};
