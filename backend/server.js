// backend/server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const searchRoutes = require("./routes/searchRoutes");

dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Allow frontend (Vite default: 5173)
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Routes
app.get("/", (req, res) => {
  res.send("MERN Product Landing API is running 🚀");
});

app.use("/api/products", productRoutes); // GET /api/products
app.use("/api", searchRoutes); // GET /api/search?q=term

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
