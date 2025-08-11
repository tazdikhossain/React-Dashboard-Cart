import React, { useCallback } from "react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, setCart } = useCart();

  const checkout = useCallback(() => {
    alert("Simulating payment processing...");
    setTimeout(() => {
      alert("Payment successful! Thank you for your purchase.");
      setCart([]);
    }, 1500);
  }, [setCart]);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id}>
            {item.name} x {item.quantity} = ${item.price * item.quantity}
          </div>
        ))
      )}
      {cart.length > 0 && (
        <button style={{ marginTop: "10px" }} onClick={checkout}>
          Checkout
        </button>
      )}
    </div>
  );
}
