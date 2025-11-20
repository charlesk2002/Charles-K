// src/pages/Cart.js
import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem, clearCart, getTotal } =
    useContext(CartContext);

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    if (cart.length === 0) return alert("Your cart is empty.");

    try {
      await addDoc(collection(db, "orders"), {
        items: cart,
        total: getTotal(),
        createdAt: serverTimestamp(),
        status: "Pending",
      });
      clearCart();
      alert("✅ Order placed successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to place order.");
    }
  };

  const payWithMoMo = async () => {
    if (!phone) return alert("Please enter your phone number.");

    setLoading(true);
    try {
      const response = await fetch(
        "http://127.0.0.1:5001/brian-duuka-shop/us-central1/momoRequestToPay",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount: getTotal(), phone }),
        }
      );
      const data = await response.json();
      console.log("MoMo Payment Response:", data);
      alert("✅ Payment request sent! Check your phone.");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to request MoMo payment.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "darkcyan" }}>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center", color: "darkcyan"}}>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #ddd",
                padding: "10px 0",
              }}
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                style={{ width: "80px", height: "80px", borderRadius: "8px" }}
              />
              <div style={{ flex: 1, marginLeft: "15px" }}>
                <h4>{item.name}</h4>
                <p>UGX {Number(item.price).toLocaleString()}</p>
              </div>

              <div>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <p style={{ width: "120px", textAlign: "right" }}>
                UGX {(item.price * item.quantity).toLocaleString()}
              </p>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "6px 10px",
                  cursor: "pointer",
                }}
              >
                ✖
              </button>
            </div>
          ))}

          <div
            style={{
              textAlign: "right",
              marginTop: "20px",
              fontSize: "18px",
              fontWeight: "bold",
            }}
          >
            Total: UGX {getTotal().toLocaleString()}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "20px",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <button
              onClick={clearCart}
              style={{
                background: "#dc3545",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Clear Cart
            </button>

            <button
              onClick={placeOrder}
              style={{
                background: "#28a745",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Place Order
            </button>
          </div>

          {/* MoMo Payment Section */}
          <div style={{ 
            color: "white",
            marginTop: "30px",
            textAlign: "center",
            background: "#072955ff",
            padding: "20px",
            borderRadius: "7px",
            }}>
            <h3>💰 Pay with MTN MoMo</h3>
            <input
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                color: "red",
                padding: "10px",
                width: "200px",
                borderRadius: "5px",
                background: "#eece19ff",  
                /*border: "1px solid #ccc",*/
                marginRight: "10px",
              }}
            />
            <button
              onClick={payWithMoMo}
              disabled={loading}
              style={{
                padding: "10px 20px",
                background: "#ff9900",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {loading ? "Processing..." : "Pay with MoMo"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
