const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://returajodcl_db_user:RApS9AmzMNSDlGvg@retutest.d7x192k.mongodb.net/?appName=retuTest";

const client = new MongoClient(uri);

async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("testDB");

    console.log("Database ready");

  } catch (error) {
    console.error(error);
  }
}

connectDB();