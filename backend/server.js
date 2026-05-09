const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/todos", require("./routes/todoRoutes"));


// Root Route (optional but useful)
app.get("/", (req, res) => {
  res.json({ message: "Backend is running 🚀" });
});


// MongoDB Connection using try/catch
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected ✔");
  } catch (error) {
    console.error("MongoDB Connection Failed ❌", error.message);
    process.exit(1); // stop server if DB fails
  }
};

connectDB();


// Server Start using try/catch (safe version)
const startServer = async () => {
  try {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start", error.message);
  }
};

startServer();