const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const mongoose = require("mongoose");
require("dotenv").config();
const dbConnect = require("./config/database");
const seedLibraryData = require("./seedData");
const { verifyToken, requireAdmin } = require("./middleware/auth");
const authController = require("./controller/authController");
const bookController = require("./controller/bookController");
const borrowController = require("./controller/borrowController");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 4009;
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5177,http://127.0.0.1:5177")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed by CORS policy"));
  },
  credentials: true
}));
app.use(express.json({ limit: "100kb" }));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, standardHeaders: true, legacyHeaders: false });

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "LibraTrack API",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString()
  });
});

app.post("/api/v1/auth/register", authLimiter, authController.register);
app.post("/api/v1/auth/login", authLimiter, authController.login);

app.get("/api/v1/books", bookController.getBooks);
app.post("/api/v1/books", verifyToken, requireAdmin, bookController.addBook);
app.delete("/api/v1/books/:id", verifyToken, requireAdmin, bookController.deleteBook);

app.post("/api/v1/borrow/issue", verifyToken, borrowController.issueBook);
app.put("/api/v1/borrow/return/:id", verifyToken, borrowController.returnBook);
app.get("/api/v1/borrow/my", verifyToken, borrowController.getMyBorrows);

app.use(errorHandler);

if (require.main === module) {
  dbConnect().then(async () => {
    await seedLibraryData();
    app.listen(PORT, () => console.log(`LIBRATRACK SERVER RUNNING AT PORT ${PORT}`));
  });
}

module.exports = app;
