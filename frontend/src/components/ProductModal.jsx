import React from "react";

const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <img src={product.imageUrl} className="modal-image" />
        <h3 className="modal-title">{product.name}</h3>
        <p className="modal-category">{product.category}</p>
        <p className="modal-price">₹{product.price.toLocaleString()}</p>
        <p className="modal-rating">⭐ {product.rating}</p>

        <button className="modal-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
