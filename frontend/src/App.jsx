import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { fetchProducts, searchProducts } from "./api";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FiltersBar from "./components/FiltersBar";
import ProductGrid from "./components/ProductGrid";
import ProductDetails from "./components/ProductDetails";
import CartPage from "./components/CartPage";

function App() {
  const [allProducts, setAllProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [sortOption, setSortOption] = useState("default");

  // CART
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    // No alert now; cleaner UX
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // Fetch products on load
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setIsLoading(true);
        const { data } = await fetchProducts();
        setAllProducts(data);
        setVisibleProducts(data);

        const uniqueCategories = [
          "all",
          ...Array.from(new Set(data.map((p) => p.category))),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error loading products:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Filters + sorting
  useEffect(() => {
    let filtered = [...allProducts];

    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm.trim() !== "") {
      const keyword = searchTerm.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(keyword)
      );
    }

    if (sortOption === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    }

    setVisibleProducts(filtered);
  }, [allProducts, selectedCategory, searchTerm, sortOption]);

  // Search + autosuggest
  const handleSearchChange = async (value) => {
    setSearchTerm(value);

    if (value.trim().length < 2) {
      setSuggestions([]);
      setIsSuggestionOpen(false);
      return;
    }

    try {
      const { data } = await searchProducts(value.trim());
      setSuggestions(data);
      setIsSuggestionOpen(true);
    } catch (err) {
      console.error("Error fetching suggestions:", err);
    }
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSuggestions([]);
    setIsSuggestionOpen(false);
  };

  return (
    <div className="app-root">
      <Header
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        suggestions={suggestions}
        onSuggestionClick={(name) => {
          setSearchTerm(name);
          setIsSuggestionOpen(false);
        }}
        clearSearch={clearSearch}
        isSuggestionOpen={isSuggestionOpen}
        setIsSuggestionOpen={setIsSuggestionOpen}
        cartCount={cart.length}
      />

      <main className="main-content">
        <Routes>
          {/* HOME / PRODUCT LIST PAGE */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <section id="products-section" className="content-section">
                  <FiltersBar
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    totalCount={visibleProducts.length}
                    onSortChange={setSortOption}
                  />

                  {isLoading ? (
                    <div className="loading-state">Loading products…</div>
                  ) : (
                    <ProductGrid
                      products={visibleProducts}
                      onAdd={addToCart}
                    />
                  )}
                </section>
              </>
            }
          />

          {/* PRODUCT DETAILS PAGE */}
          <Route
            path="/product/:id"
            element={<ProductDetails onAdd={addToCart} />}
          />

          {/* CART PAGE */}
          <Route
            path="/cart"
            element={<CartPage cart={cart} onRemove={removeFromCart} />}
          />
        </Routes>
      </main>

      <footer className="footer">
        <p className="footer-text">
          Demo Product Landing Page © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

export default App;

