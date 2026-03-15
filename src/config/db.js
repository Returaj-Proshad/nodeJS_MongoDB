const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGO_URI);

async function connectDB() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connected");

    const db = client.db("retuTest");
    return db;

  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

module.exports = connectDB;