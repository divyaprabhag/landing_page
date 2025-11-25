// frontend/src/components/ProductDetails.jsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductById } from "../api";

const ProductDetails = ({ onAdd }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const { data } = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        console.error("Error loading product:", err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <div className="loading-state">Loading product details…</div>;
  }

  if (!product) {
    return (
      <div className="empty-state">
        <p>Product not found.</p>
        <button className="product-cta" onClick={() => navigate("/")}>
          Back to Products
        </button>
      </div>
    );
  }

  const { name, imageUrl, price, rating, category } = product;

  return (
    <section className="content-section product-details-page">
      <button className="back-link" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-layout">
        <div className="details-image-wrap">
          <img src={imageUrl} alt={name} className="details-image" />
        </div>

        <div className="details-info">
          <p className="details-category">{category}</p>
          <h1 className="details-title">{name}</h1>
          <p className="details-rating">⭐ {rating.toFixed(1)}</p>

          <p className="details-price">
            ₹{price.toLocaleString("en-IN")}
          </p>

          <p className="details-description">
            This is a demo description for the product. In a real application,
            this text would come from the database. It is here just to showcase
            layout, spacing and typography for your assignment.
          </p>

          <div className="details-actions">
            <button
              className="cta primary"
              onClick={() => onAdd(product)}
            >
              Add to Cart
            </button>
            <button
              className="cta outline"
              onClick={() => navigate("/cart")}
            >
              Go to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
