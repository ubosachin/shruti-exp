const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDatabase = require("./config/database");
const apiRoutes = require("./routes/apiRoutes");

const app = express();
const PORT = process.env.PORT || 4007;

app.use(cors());
app.use(express.json());
app.use("/api/v1", apiRoutes);

if (require.main === module) {
  connectDatabase().then(() => {
    app.listen(PORT, () => console.log(`Document Vault API running on port ${PORT}`));
  });
}

module.exports = app;
