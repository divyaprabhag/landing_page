// backend/routes/searchRoutes.js
const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// GET /api/search?q=term
router.get("/search", async (req, res) => {
  const term = (req.query.q || "").trim();

  if (!term) {
    return res.json([]);
  }

  try {
    const regex = new RegExp(term, "i"); // case-insensitive, partial match
    const matches = await Product.find({ name: { $regex: regex } })
      .limit(5)
      .select("name category price rating imageUrl");

    res.json(matches);
  } catch (err) {
    console.error("Error searching products:", err);
    res.status(500).json({ message: "Server error while searching products" });
  }
});

module.exports = router;
