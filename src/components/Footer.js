import React from "react";

function Footer() {
  return (
    <footer
      style={{
        background: "darkcyan",
        color: "white",
        padding: "20px",
        textAlign: "center",
        marginTop: "40px",
      }}
    >
      <p>© {new Date().getFullYear()} Brian Duuka Digital Shop. All rights reserved.</p>
      <p>
        <a
          href="/about"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          About Us
        </a>
        |
        <a
          href="/contact"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          Contact
        </a>
        |
        <a
          href="/products"
          style={{ color: "white", margin: "0 10px", textDecoration: "none" }}
        >
          Products
        </a>
      </p>
    </footer>
  );
}

export default Footer;
