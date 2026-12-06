const mongoose = require("mongoose");

const connectDatabase = async () => {
  const uri = process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/exp05_library";
  await mongoose.connect(uri);
  console.log("MongoDB connected for Online Library REST API");
};

module.exports = connectDatabase;
