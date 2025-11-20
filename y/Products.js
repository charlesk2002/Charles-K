import React, { useEffect, useState, useContext } from "react";
import { db } from "../firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { CartContext } from "../context/CartContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import "./Products.css";

function Products({ selectedCategory }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
        let snapshot = await getDocs(q);
        let list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));

        if (selectedCategory && selectedCategory !== "All") {
          list = list.filter((p) => p.category === selectedCategory);
        }

        setProducts(list);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedCategory]);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group products by category
  const groupedProducts = filteredProducts.reduce((groups, product) => {
    if (!groups[product.category]) groups[product.category] = [];
    groups[product.category].push(product);
    return groups;
  }, {});

  const handleAddToCart = (product, e) => {
    e.stopPropagation(); // prevent card click
    addToCart(product);
    const audio = new Audio("/sounds/add-to-cart.mp3");
    audio.play().catch((err) => console.log("Sound error:", err));

    toast.success(`🛒 ${product.name} added to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
      theme: "colored",
      style: { background: "#007bff", color: "white", fontWeight: "bold", borderRadius: "10px" },
    });
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <div className="products-container">
      <ToastContainer />

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
        </div>
      ) : (
        <div>
          {Object.keys(groupedProducts).length > 0 ? (
            Object.keys(groupedProducts).map((category) => (
              <div key={category} className="category-group">
                <h2 className="category-title">{category}</h2>
                <div className="products-grid">
                  {groupedProducts[category].map((product) => (
                    <div
                      className="product-card"
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      style={{ cursor: "pointer" }}
                    >
                      <img src={product.imageUrl} alt={product.name} />
                      <h3>{product.name}</h3>
                      <p>
                        <span className="ugx">UGX </span>
                        <span className="price">{Number(product.price).toLocaleString()}</span>
                      </p>
                      <p className="description">{product.description}</p>
                      <button onClick={(e) => handleAddToCart(product, e)}>Add to Cart</button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="no-products">No products found. Try a different search!</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Products;
