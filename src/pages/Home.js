// src/pages/Home.js
import React, { useState, useEffect } from "react";
import Banner from "../components/Banner";
import CategoryButtons from "../components/CategoryButtons";
import ProductList from "../components/ProductList";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

// Auth components
import Login from "../components/Login";
import Register from "../components/Register";
import Logout from "../components/Logout";

function Home() {
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    // Track auth state
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div>
      {/* ✅ Banner only appears here */}
      <Banner
        title="New Gadgets, New Deals!"
        subtitle="Fast Delivery • Best Prices • Secure Payments"
        badges={["🚀 Fast Delivery", "💳 Pay Online", "🔥 Hot Deals"]}
        cta={[
          { text: "Shop Now", href: "/products", type: "primary" },
          { text: "Learn More", href: "/about", type: "ghost" },
        ]}
      />

      {/* Auth Section */}
      <div style={{ textAlign: "center", padding: "20px", background: "#f5f5f5" }}>
        {user ? (
          <>
            <p>
              Welcome, <strong>{user.email}</strong> 🎉
            </p>
            <Logout />
          </>
        ) : (
          <>
            <h3>Sign in to save your cart & orders (optional)</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
              <button onClick={() => { setShowLogin(!showLogin); setShowRegister(false); }}>
                Login
              </button>
              <button onClick={() => { setShowRegister(!showRegister); setShowLogin(false); }}>
                Sign Up
              </button>
            </div>

            {showLogin && <Login />}
            {showRegister && <Register />}
          </>
        )}
      </div>

      {/* Shop content */}
      <div style={{ padding: "20px" }}>
        <CategoryButtons />
        <ProductList />
      </div>
    </div>
  );
}

export default Home;
