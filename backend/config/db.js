  // // backend/config/db.js
  // const mongoose = require("mongoose");

  // const connectDB = async () => {
  //   try {
  //     await mongoose.connect(MONGO_URI, {
  //       dbName: DB_NAME,
  //     });
  //     console.log("✅ MongoDB connected");
  //   } catch (err) {
  //     console.error("❌ MongoDB connection error:", err.message);
  //     process.exit(1);
  //   }
  // };

  // module.exports = connectDB;



  // backend/config/db.js
const mongoose = require("mongoose");
require("dotenv").config();   // <-- IMPORTANT

const MONGO_URI = process.env.MONGO_URI;   // <-- READ from .env

const connectDB = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error("MONGO_URI is not defined");
    }

    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
