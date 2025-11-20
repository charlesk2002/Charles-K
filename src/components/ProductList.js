import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

function ProductList({ selectedCategory }) {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    const fetchProducts = async () => {
      const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
      let snapshot = await getDocs(q);
      let list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

      if (selectedCategory && selectedCategory !== "All") {
        list = list.filter(p => p.category === selectedCategory);
      }

      setProducts(list);
    };
    fetchProducts();
  }, [selectedCategory]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart(prevCart => {
      const exists = prevCart.find(item => item.id === product.id);
      if (exists) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    alert(`${product.name} added to cart!`);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center", // center the grid container
        width: "100%",
        marginTop: "30px",
      }}
    >
      <div
        style={{
          display: "grid",
          gap: "20px",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          maxWidth: "1000px",
          width: "100%",
        }}
      >
        {products.map(product => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "10px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h3>{product.name}</h3>
            <p>UGX {Number(product.price).toLocaleString()}</p>
            <p>{product.description}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <button
              onClick={() => addToCart(product)}
              style={{
                marginTop: "10px",
                padding: "8px 12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
        {products.length === 0 && (
          <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
            No products found in this category.
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
