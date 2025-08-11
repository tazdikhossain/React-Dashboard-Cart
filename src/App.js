import React from "react";
import { CartProvider } from "./context/CartContext";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <CartProvider>
      <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
        <h1>React Dashboard & Shopping Cart</h1>
        <ProductList />
        <Cart />
        <Dashboard />
      </div>
    </CartProvider>
  );
}
