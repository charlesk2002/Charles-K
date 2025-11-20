import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { doc, getDoc, collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const relatedRef = useRef(null);

  const scrollLeft = () => {
    relatedRef.current.scrollBy({ left: -250, behavior: "smooth" });
  };

  const scrollRight = () => {
    relatedRef.current.scrollBy({ left: 250, behavior: "smooth" });
  };

useEffect(() => {
  const fetchProduct = async () => {
    const docRef = doc(db, "products", id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      setProduct({ id: snap.id, ...snap.data() });
    }
    setLoading(false);
  };

  fetchProduct();

  // Scroll to top when a new product is loaded
  window.scrollTo({ top: 0, behavior: "smooth" });

}, [id]);


useEffect(() => {
  if (!product?.category) return;

  const fetchRelated = async () => {
    const q = query(
      collection(db, "products"),
      where("category", "==", product.category)
    );
    const snap = await getDocs(q);
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((p) => p.id !== product.id);
    setRelated(items);

    // ✅ After setting related, check if arrows are needed
    setTimeout(() => { // wait for render
      const relatedRow = relatedRef.current;
      if (relatedRow) {
        setShowLeftArrow(false);
        setShowRightArrow(relatedRow.scrollWidth > relatedRow.clientWidth);
      }
    }, 100);
  };

  fetchRelated();
}, [product]);

  if (loading) return <div className="loading-container"><div className="spinner" />Loading...</div>;
  if (!product) return <h2>Product Not Found</h2>;

  const discount = product.discount || 0;
  const finalPrice = product.price - (product.price * discount) / 100;

  return (
    <main className="product-details-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>

      <section className="product-details-card">
        <ProductGallery product={product} />
        <div className="product-info">
          <h2>{product.name}</h2>

          <p className="product-price">
            <span className="main-price">UGX {finalPrice.toLocaleString()}</span><br />
            {discount > 0 && <span className="old-price">UGX {product.price.toLocaleString()}</span>}<br />
            {discount > 0 && <span className="discount-badge">-{discount}%</span>}
          </p>

          <p className="product-description">{product.description}</p>

          <p className="product-category">
            <strong>Category:</strong> {product.category}
          </p>

          <div className="desktop-actions">
<button
  className="add-to-cart-btn"
  onClick={() => {
    addToCart(product);

    // Play Sound
    const sound = new Audio("/cart.mp3"); // Add file to public/cart.mp3
    sound.play();

    // Toast message
    toast.success(`${product.name} added to cart ✅`);
  }}
>
  Add to Cart
</button>

            <a href="tel:+256701043332" className="call-btn">📞 Call</a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-section">
          <div className="related-header-bar">
            <h3>Related Products</h3>
          </div>

          <div className="related-wrapper">
            <button className="arrow-btn" onClick={scrollLeft}>‹</button>

            <div className="related-row" ref={relatedRef}>
              {related.map((item) => (
                <Link key={item.id} to={`/product/${item.id}`} className="related-card">
                  <img src={item.imageUrl || "/placeholder.png"} alt={item.name} />
                  <p className="related-name">{item.name}</p>
                  <p className="related-price">UGX {item.price.toLocaleString()}</p> 
                  <p className="related-category">{item.category}</p>
                </Link>
              ))}
            </div>

            <button className="arrow-btn" onClick={scrollRight}>›</button>
          </div>
        </section>
      )}
      <ToastContainer position="bottom-right" autoClose={1200} />

    </main>
  );
}

const ProductGallery = ({ product }) => {
  const images = [product.imageUrl, ...(product.images || [])].filter(Boolean);
  const [mainImage, setMainImage] = useState(images[0]);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    setMainImage(images[0]); // Reset when product changes
  }, [product]);

  return (
    <div className="image-gallery">
      <div
        className={`main-image-container ${zoom ? "zoomed" : ""}`}
        onClick={() => setZoom(!zoom)}
      >
        <img src={mainImage} alt="main" className="main-image" />
      </div>

      <div className="thumbnail-row">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="thumb"
            className={`thumbnail ${mainImage === img ? "active" : ""}`}
            onClick={() => setMainImage(img)}
          />
        ))}
      </div>
    </div>
  );
};
