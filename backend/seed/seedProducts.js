// backend/seed/seedProducts.js
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Product = require("../models/Product");

const seed = async () => {
  try {
    await connectDB();

    // Clear existing products so you always have a clean, predictable set
    await Product.deleteMany({});

    const sampleProducts = [
      {
        name: "Aurora Wireless Earbuds",
        category: "Electronics",
        price: 2499,
        rating: 4.5,
        imageUrl: "https://m.media-amazon.com/images/I/612vCw6+gKL._AC_UF1000,1000_QL80_.jpg",
      },
      {
        name: "Nimbus Noise Cancelling Headphones",
        category: "Electronics",
        price: 4899,
        rating: 4.7,
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY3voVaSwpKa2N7sgXTcdOH67D0hYbHZEe9g&s",
      },
      {
        name: "CloudSoft Cotton T-Shirt",
        category: "Fashion",
        price: 699,
        rating: 4.2,
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_6pm1lWk6RyVOKWsW9r9UA_6xXkVXPkv95Q&s",
      },
      {
        name: "UrbanSteps Running Shoes",
        category: "Footwear",
        price: 2199,
        rating: 4.4,
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1CspniGQfqN2PjXFe0GgeFVwDiSnh17__eQ&s",
      },
      {
        name: "Smartphone Max 20",
        category: "Mobiles",
        price: 18999,
        rating: 4.3,
        imageUrl: "https://images.gizbot.com/img/2024/07/phonesunder20k2-1721999633.jpeg",
      },
      {
        name: "Smartphone Lite 10",
        category: "Mobiles",
        price: 10999,
        rating: 4.1,
        imageUrl: "https://rukminim2.flixcart.com/image/480/480/kv1a4cw0/mobile/b/s/c/note-10-lite-2109106a1i-redmi-original-imag8yuwfngnj33u.jpeg?q=90",
      },
      {
        name: "BrewMaster Coffee Maker",
        category: "Appliances",
        price: 3299,
        rating: 4.0,
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsDNUbGjGTprpKmdQHJeR6IWFFqexoBX4ZRw&s",
      },
      {
        name: "HomeGlow LED Strip Lights",
        category: "Home & Decor",
        price: 899,
        rating: 4.6,
        imageUrl: "https://thegreenfortune.com/wp-content/uploads/2025/05/20.webp",
      },
      {
        name: "Skyline Travel Backpack",
        category: "Bags & Luggage",
        price: 1599,
        rating: 4.3,
        imageUrl: "https://rukminim2.flixcart.com/image/480/640/xif0q/backpack/v/f/f/15-15-l-casual-office-travel-backpack-for-men-and-women-4004-original-imah6w9yvfrgkfrd.jpeg?q=90",
      },
      {
        name: "ZenWork Wireless Keyboard",
        category: "Electronics",
        price: 1499,
        rating: 4.1,
        imageUrl: "https://m.media-amazon.com/images/I/71TRDyIUBlL._AC_UF1000,1000_QL80_.jpg",
      },
      {
        name: "FlexPro Yoga Mat",
        category: "Sports",
        price: 999,
        rating: 4.4,
        imageUrl: "https://flyoutshop.com/wp-content/uploads/2024/10/Tatami-Roll-Royal-Blue.jpeg",
      },
      {
        name: "CrystalClear Water Bottle",
        category: "Sports",
        price: 499,
        rating: 4.2,
        imageUrl: "https://m.media-amazon.com/images/I/41zCUJ7unwL._AC_UF1000,1000_QL80_.jpg",
      },
    ];

    await Product.insertMany(sampleProducts);
    console.log("✅ Sample products inserted");
    process.exit(0);
  } catch (err) {
    console.error("❌ Error seeding products:", err);
    process.exit(1);
  }
};

seed();
