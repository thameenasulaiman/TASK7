import React from "react";
function CartModal({ cart, removeFromCart, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Your Cart</h3>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-img" />
              <div className="cart-info">
                <p>{item.title}</p>
                <p>${item.price}</p>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
export default CartModal;
