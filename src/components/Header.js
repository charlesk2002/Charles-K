import React, { useState, useEffect } from "react";
import logo from "../assets/logo3.png";
import { FiUser } from "react-icons/fi";      // Account icon
import { FiPackage } from "react-icons/fi";   // Orders icon


function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Load cart count from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      const totalItems = parsed.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    }
  }, []);

  return (
    <header
      style={{
        background: "#045d64",
        color: "#fff",
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        fontSize: "15px",
      }}
    >
{/* Logo / Brand */}
<div style={{ display: "flex", alignItems: "center", fontWeight: "700", fontSize: "1.4rem" }}>
<img 
  src={logo} 
  alt="Brian Duuka Logo" 
  style={{ width: "100px", height: "45px", marginRight: "10px", borderRadius: "10%", fontSize: "15px" }} 
/>

  Brian Duuka Digital Shop
</div>


      {/* Desktop Nav */}
      <nav className="desktop-nav" style={{ display: "none", gap: "1.5rem" }}>
        <a href="/" style={linkStyle}>Home</a>
        <a href="/products" style={linkStyle}>Products</a>
        <a href="/about" style={linkStyle}>About Us</a>
        <a href="/contact" style={linkStyle}>Contact</a>
      </nav>

      {/* Desktop User Actions */}
      <div className="desktop-actions" style={{ display: "none", gap: "1.5rem", alignItems: "center" }}>
        <a href="/cart" style={{ ...linkStyle, position: "relative" }}>
          🛒 Cart
          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-10px",
                background: "red",
                color: "white",
                fontSize: "12px",
                borderRadius: "50%",
                padding: "2px 6px",
                fontWeight: "bold",
              }}
            >
              {cartCount}
            </span>
          )}
        </a>
        <a href="/orders" style={linkStyle}>📦 Orders</a>
        <a href="/account" style={linkStyle}>👤 Account</a>
        <a href="/admin" className="Admin"style={linkStyle}>Admin</a>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "transparent",
          border: "none",
          fontSize: "1.6rem",
          color: "#fff",
          cursor: "pointer",
        }}
        className="menu-btn"
      >
        ☰
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          style={{
            position: "absolute",
            top: "60px",
            right: "20px",
            background: "#0ea5a1",
            padding: "12px 20px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,.3)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <a href="/" style={linkStyle}>Home</a>
          <a href="/products" style={linkStyle}>Products</a>
          <a href="/about" style={linkStyle}>About Us</a>
          <a href="/contact" style={linkStyle}>Contact</a>
          <hr style={{ border: "0.5px solid rgba(255,255,255,0.3)" }} />
          <a href="/cart" style={{ ...linkStyle, position: "relative" }}>
            🛒 Cart
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-6px",
                  right: "-12px",
                  background: "red",
                  color: "white",
                  fontSize: "12px",
                  borderRadius: "50%",
                  padding: "2px 6px",
                  fontWeight: "bold",
                }}
              >
                {cartCount}
              </span>
            )}
          </a>
<a href="/orders" style={{ ...linkStyle, display: "flex", alignItems: "center", gap: "6px" }}>
  <FiPackage size={18} /> Orders
</a>
<a href="/account" style={{ ...linkStyle, display: "flex", alignItems: "center", gap: "6px" }}>
  <FiUser size={18} /> Account
</a>

        </div>
      )}

      {/* Responsive Rules */}
      <style>
        {`
          @media (min-width: 768px) {
            .desktop-nav, .desktop-actions {
              display: flex !important;
            }
            .menu-btn {
              display: none !important;
            }   
                       .Admin {
              display: none !important;
            }
          }
        `}
      </style>
    </header>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "500",
};

export default Header;
