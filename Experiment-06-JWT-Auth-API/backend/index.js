const express = require("express");
require("dotenv").config();
const connectDatabase = require("./config/database");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 4006;

app.use(express.json());
app.use("/api/v1/auth", authRoutes);

if (require.main === module) {
  connectDatabase().then(() => {
    app.listen(PORT, () => console.log(`JWT Auth API running on port ${PORT}`));
  });
}

module.exports = app;
