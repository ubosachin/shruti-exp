const mongoose = require("mongoose");

const connectDatabase = async () => {
  const uri = process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/exp06_jwt_auth";
  await mongoose.connect(uri);
  console.log("MongoDB connected for JWT Auth API");
};

module.exports = connectDatabase;
