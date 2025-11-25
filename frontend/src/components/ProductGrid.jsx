// frontend/src/components/ProductGrid.jsx

import ProductCard from "./ProductCard";

const ProductGrid = ({ products, onAdd }) => {
  if (!products.length) {
    return (
      <div className="empty-state">
        <p>No products match your filters.</p>
        <p className="empty-sub">
          Try clearing the search or changing category.
        </p>
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
