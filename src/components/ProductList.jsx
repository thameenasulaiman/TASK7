import ProductCard from "./ProductCard";
import React from "react";
function ProductList({ products, addToCart }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />

      ))}
    </div>
  );
}

export default ProductList;