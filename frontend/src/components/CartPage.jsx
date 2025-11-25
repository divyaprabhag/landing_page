// frontend/src/components/CartPage.jsx

import { useState } from "react";

const CartPage = ({ cart, onRemove }) => {
  const [showLoginMsg, setShowLoginMsg] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (!cart.length) {
    return (
      <section className="content-section">
        <h2 className="section-title">Your Cart</h2>
        <div className="empty-state">
          <p>Your cart is empty.</p>
          <p className="empty-sub">Add some products to see them here.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="content-section cart-page">
      <h2 className="section-title">Your Cart ({cart.length} items)</h2>

      <div className="cart-layout">
        <div className="cart-list">
          {cart.map((item, index) => (
            <article key={index} className="cart-item">
              <div className="cart-item-media">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="cart-item-img"
                />
              </div>

              <div className="cart-item-body">
                <p className="cart-item-category">{item.category}</p>
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
              </div>

              <button
                className="cart-item-remove"
                onClick={() => onRemove(index)}
              >
                Remove
              </button>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h3>Price Details</h3>

          <p className="cart-total-label">
            Total Amount
            <span className="cart-total-value">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </p>

          {/* UPDATED PLACE ORDER BUTTON */}
          <button
            className="cta primary"
            onClick={() => setShowLoginMsg(true)}
          >
            Place Order (Demo)
          </button>
        </aside>
      </div>

      {/* ⭐ CENTER POPUP MESSAGE */}
      {showLoginMsg && (
        <div className="login-popup-overlay">
          <div className="login-popup">
            <h3>Login Required</h3>
            <p>You need to log in to place your order.</p>

            <button
              className="popup-btn"
              onClick={() => setShowLoginMsg(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartPage;
