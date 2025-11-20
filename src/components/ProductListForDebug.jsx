import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";

export default function ProductListForDebug() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        console.log("Fetched products from Firestore:", data); // DEBUG log
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to fetch products. Check console for details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading products...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Debug Product List</h2>
      <p>Click a product to go to its details page:</p>
      <ul>
        {products.map(product => (
          <li key={product.id} style={{ margin: "10px 0" }}>
            <Link to={`/product/${product.id}`} style={{ fontWeight: "bold" }}>
              {product.name}
            </Link>
            <div>
              ID: <code>{product.id}</code>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
