import React, { useState, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetails from "./components/ProductDetails";


// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import CategoryButtons from "./components/CategoryButtons";

// Context
import { CartProvider } from "./context/CartContext";

// AdminRoute (move import to top)
import AdminRoute from "./components/AdminRoute";

// Lazy-loaded pages
const Home = React.lazy(() => import("./pages/Home"));
const About = React.lazy(() => import("./pages/About"));
const Contact = React.lazy(() => import("./pages/Contact"));
const Products = React.lazy(() => import("./pages/Products"));
const Cart = React.lazy(() => import("./pages/Cart"));
const Orders = React.lazy(() => import("./pages/Orders"));
const Account = React.lazy(() => import("./pages/Account"));
const Admin = React.lazy(() => import("./pages/Admin"));
const ProductListForDebug = React.lazy(() =>
  import("./components/ProductListForDebug")
);

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <CartProvider>
      <Router>
        <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <Header />

          <main style={{ flex: 1 }}>
            <Suspense fallback={<div>Loading...</div>}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <div>
                      <Banner />
                      <CategoryButtons
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                      />
                      <Products selectedCategory={selectedCategory} />
                    </div>
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/products" element={<Products />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/account" element={<Account />} />
                <Route path="/product/:id" element={<ProductDetails />} />
               

                <Route
                  path="/admin"
                  element={
                    <AdminRoute>
                      <Admin />
                    </AdminRoute>
                  }
                />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
