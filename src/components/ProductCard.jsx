import React from "react";
function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-img" />
      <h4>{product.title}</h4>
      <p className="price">${product.price}</p>
      <button className="btn add" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}
export default ProductCard;
