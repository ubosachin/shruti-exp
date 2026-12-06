const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "libratrack_prod_secret_2026";
exports.verifyToken = (req, res, next) => {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) return res.status(401).json({ success: false, message: "Unauthorized" });
  try {
    req.user = jwt.verify(header.split(" ")[1], SECRET);
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};
exports.requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") return res.status(403).json({ success: false, message: "Admin access required" });
  return next();
};
