import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

const categories = [
  "Trending",
  "Laptops",
  "Phones",
  "Electronics",
  "Lighting",
  "Tablets",
  "Others",
  "Services",
];

function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    imageUrl: "",
    category: categories[0],
    editId: null,
  });

  // Fetch products safely
  const fetchProducts = async () => {
    try {
      const snapshot = await getDocs(collection(db, "products"));
      const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setProducts(list || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.description || !form.imageUrl) {
      alert("Please fill in all fields, including image URL.");
      return;
    }

    setLoading(true);
    try {
      if (form.editId) {
        const productRef = doc(db, "products", form.editId);
        await updateDoc(productRef, {
          name: form.name,
          price: Number(form.price),
          description: form.description,
          imageUrl: form.imageUrl,
          category: form.category,
        });
        alert("✅ Product updated successfully!");
      } else {
        await addDoc(collection(db, "products"), {
          name: form.name,
          price: Number(form.price),
          description: form.description,
          imageUrl: form.imageUrl,
          category: form.category,
          createdAt: serverTimestamp(),
        });
        alert("✅ Product added successfully!");
      }

      setForm({
        name: "",
        price: "",
        description: "",
        imageUrl: "",
        category: categories[0],
        editId: null,
      });
      fetchProducts();
    } catch (error) {
      console.error(error);
      alert("❌ Error saving product.");
    }
    setLoading(false);
  };

  const handleDelete = async (product) => {
    if (window.confirm(`Delete ${product.name}?`)) {
      try {
        await deleteDoc(doc(db, "products", product.id));
        alert("✅ Product deleted.");
        fetchProducts();
      } catch (error) {
        console.error(error);
        alert("❌ Failed to delete product.");
      }
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name || "",
      price: product.price || "",
      description: product.description || "",
      imageUrl: product.imageUrl || "",
      category: product.category || categories[0],
      editId: product.id,
    });
    window.scrollTo(0, 0);
  };

  // Group products by category safely
  const groupedProducts = (products || []).reduce((groups, product) => {
    const cat = product.category || "Others";
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(product);
    return groups;
  }, {});

  return (
    <div className="admin-container">
      <h1>Admin Dashboard</h1>

      {/* Add/Edit Form */}
      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price (UGX)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Paste image URL"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : form.editId
            ? "Update Product"
            : "Add Product"}
        </button>

        {form.editId && (
          <button
            type="button"
            onClick={() =>
              setForm({
                name: "",
                price: "",
                description: "",
                imageUrl: "",
                category: categories[0],
                editId: null,
              })
            }
          >
            Cancel Edit
          </button>
        )}
      </form>

      {/* Products grouped by category */}
      {Object.keys(groupedProducts).map((category) => (
        <div className="category-group" key={category}>
          <h2>{category}</h2>
          <div className="products-grid">
            {groupedProducts[category].map((product) => (
              <div className="product-card" key={product.id}>
                <img src={product.imageUrl} alt={product.name} />
                <h3>{product.name}</h3>
                <p>UGX {Number(product.price || 0).toLocaleString()}</p>
                <p>{product.description || ""}</p>
                <div className="admin-buttons">
                  <button onClick={() => handleEdit(product)}>✏️ Edit</button>
                  <button
                    onClick={() => handleDelete(product)}
                    className="delete-btn"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Admin;
