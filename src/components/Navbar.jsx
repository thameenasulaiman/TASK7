import React from "react";
function Navbar({ cartCount, onCartClick }) {
  return (
    <div className="navbar">
      <h2>:)My Store</h2>
      <button className="cart-btn" onClick={onCartClick}>
        Cart ({cartCount})
      </button>
    </div>
  );
}

export default Navbar;
