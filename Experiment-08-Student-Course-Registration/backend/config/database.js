const mongoose = require("mongoose");
module.exports = async () => {
  await mongoose.connect(process.env.DATABASE_URL || "mongodb://127.0.0.1:27017/exp08_registration");
  console.log("MongoDB connected for Course Registration System");
};
