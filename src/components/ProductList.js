import React, { useState, useCallback } from "react";
// import { useCart } from "../context/CartContext";
// import useProducts from "../hooks/useProducts";

import {useCart} from "../context/CartContext";
import useProducts from "../hooks/useProducts";

function ProductItem({ product, onAdd }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      {product.name} - ${product.price}
      <button style={{ marginLeft: "10px" }} onClick={() => onAdd(product)}>
        Add to Cart
      </button>
    </div>
  );
}

const MemoizedProductItem = React.memo(ProductItem);

export default function ProductList() {
  const [search, setSearch] = useState("");
  const products = useProducts(search);
  const { addToCart } = useCart();

  // useCallback to prevent re-creation
  const handleAddToCart = useCallback(
    (product) => {
      addToCart(product);
    },
    [addToCart]
  );

  return (
    <div>
      <h2>Products</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", width: "100%", padding: "6px" }}
      />
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        products.map((p) => (
          <MemoizedProductItem key={p.id} product={p} onAdd={handleAddToCart} />
        ))
      )}
    </div>
  );
}
