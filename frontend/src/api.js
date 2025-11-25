// frontend/src/api.js
import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Get all products
export const fetchProducts = () => apiClient.get("/products");

// Search product suggestions
export const searchProducts = (query) =>
  apiClient.get("/search", { params: { q: query } });

// ⭐ NEW — Fetch single product by ID
export const fetchProductById = (id) => apiClient.get(`/products/${id}`);
