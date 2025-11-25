// frontend/src/components/ProductCard.jsx

import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onAdd }) => {
  const navigate = useNavigate();
  const { _id, name, price, rating, imageUrl, category } = product;

  const renderStars = (value) => {
    const full = Math.floor(value);
    const stars = "★".repeat(full).padEnd(5, "☆");
    return `${stars} ${value.toFixed(1)}`;
  };

  return (
    <article className="product-card">
      <div className="product-media">
        <img src={imageUrl} alt={name} className="product-image" />
      </div>

      <div className="product-body">
        <p className="product-category">{category}</p>

        <h3 className="product-name">{name}</h3>

        <p className="product-rating">{renderStars(rating)}</p>

        <div className="product-footer">
          <span className="product-price">
            ₹{price.toLocaleString("en-IN")}
          </span>

          <div className="product-actions">
            <button
              className="product-cta"
              onClick={() => navigate(`/product/${_id}`)}
            >
              View Details
            </button>
            <button
              className="product-add"
              onClick={() => onAdd(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
