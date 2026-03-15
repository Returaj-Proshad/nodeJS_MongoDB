const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

async function startServer() {

  const db = await connectDB();

  // attach db to request
  app.use((req, res, next) => {
    req.db = db;
    next();
  });

  app.use("/api/users", userRoutes);

  app.listen(5000, () => {
    console.log("🚀 Server running on port 5000");
  });
}

startServer();