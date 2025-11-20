import React, { useState, useEffect } from "react";
import logo from "../assets/logo3.png";
import { FiUser, FiPackage, FiMenu, FiX, FiShoppingCart } from "react-icons/fi";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const parsed = JSON.parse(savedCart);
      const totalItems = parsed.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    }
  }, []);

  return (
    <header className="header">
      {/* Logo */}
      <div className="logo-container">
        <img src={logo} alt="Brian Duuka Logo" className="logo" />
        <span className="brand-name">Brian Duuka Digital Shop</span>
      </div>

      {/* Desktop Nav */}
      <nav className="desktop-nav">
        <a href="/">Home</a>
        <a href="/products">Products</a>
        <a href="/about">About Us</a>
        <a href="/contact">Contact</a>
      </nav>

      {/* Desktop Actions */}
      <div className="desktop-actions">
        <a href="/cart" className="icon-link">
          <FiShoppingCart size={18} />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </a>
        <a href="/orders" className="icon-link">
          <FiPackage size={18} />
        </a>
        <a href="/account" className="icon-link">
          <FiUser size={18} />
        </a>
        <a href="/admin" className="icon-link admin-link">Admin</a>
      </div>

      {/* Mobile Menu Button */}
      <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
      </button>

      {/* Mobile Sliding Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="/" className="mobile-link">Home</a>
        <a href="/products" className="mobile-link">Products</a>
        <a href="/about" className="mobile-link">About Us</a>
        <a href="/contact" className="mobile-link">Contact</a>
        <hr />
        <a href="/cart" className="mobile-link">
          <FiShoppingCart size={22} /> Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </a>
        <a href="/orders" className="mobile-link"><FiPackage size={22} /> Orders</a>
        <a href="/account" className="mobile-link"><FiUser size={22} /> Account</a>
      </div>

      <style>{`
        .header {
          position: sticky;
          top: 0;
          z-index: 1000;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 20px;
          background: #045d64;
          color: #fff;
          font-size: 15px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        .logo-container {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          font-size: 1.3rem;
        }
        .logo { width: 100px; height: 45px; border-radius: 10%; }
        .desktop-nav { display: none; gap: 1.5rem; }
        .desktop-nav a, .desktop-actions a { color: #fff; text-decoration: none; font-weight: 500; transition: color 0.2s; }
        .desktop-nav a:hover, .desktop-actions a:hover { color: #0ea5a1; }
        .desktop-actions { display: none; gap: 1rem; align-items: center; }
        .icon-link { position: relative; display: flex; align-items: center; gap: 4px; }
        .badge { position: absolute; top: -6px; right: -10px; background: red; color: #fff; font-size: 12px; border-radius: 50%; padding: 2px 6px; font-weight: bold; }

        .menu-btn { background: transparent; border: none; color: #fff; cursor: pointer; }

        /* Mobile Sliding Menu */
        .mobile-menu {
          position: fixed;
          top: 0;
          left: -100%;
          width: 250px;
          height: 100vh;
          background: #045d64;
          color: #fff;
          display: flex;
          flex-direction: column;
          padding: 60px 20px;
          gap: 20px;
          transition: left 0.3s ease;
          z-index: 1500;
        }
        .mobile-menu.open { left: 0; }
        .mobile-link { font-size: 1.2rem; color: #fff; text-decoration: none; display: flex; align-items: center; gap: 10px; }
        .mobile-link:hover { color: #0ea5a1; }
        .mobile-menu hr { border: 0.5px solid rgba(255,255,255,0.3); }

        /* Responsive rules */
        @media (min-width: 768px) {
          .desktop-nav, .desktop-actions { display: flex; }
          .menu-btn, .mobile-menu { display: none; }
          .admin-link { display: none; }
        }
      `}</style>
    </header>
  );
}

export default Header;
