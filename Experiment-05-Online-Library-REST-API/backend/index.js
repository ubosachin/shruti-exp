const express = require("express");
require("dotenv").config();
const connectDatabase = require("./config/database");
const libraryRoutes = require("./routes/libraryRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 4005;

app.use(express.json());
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({ success: true, service: "Online Library REST API" });
});
app.use("/api/v1", libraryRoutes);
app.use(errorHandler);

if (require.main === module) {
  connectDatabase().then(() => {
    app.listen(PORT, () => console.log(`Online Library API running on port ${PORT}`));
  });
}

module.exports = app;
