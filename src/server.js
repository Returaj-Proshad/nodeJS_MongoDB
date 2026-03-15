const connectDB = require("./config/db");

async function start() {
  const db = await connectDB();

  const users = db.collection("users");

  const result = await users.insertOne({
    name: "Returaj",
    skill: "Flutter",
    createdAt: new Date()
  });

  console.log("Inserted:", result.insertedId);
}

start();