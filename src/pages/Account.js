import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

function Account() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("login"); // "login" | "register" | "account"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const adminEmail = process.env.REACT_APP_ADMIN_EMAIL;

  // Check user auth status
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setView("account");
      } else {
        setView("login");
      }
    });
    return () => unsubscribe();
  }, []);

  // Login handler
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Register handler
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setShowLogoutModal(false);
      alert("Logged out ✅");
    } catch (error) {
      alert(error.message);
    }
  };

  // ---------------------
  // Render Different Views
  // ---------------------

  if (view === "login" && !user) {
    return (
      <div style={styles.container}>
        <h2>Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
        <p style={styles.text}>
          Don't have an account?{" "}
          <span style={styles.link} onClick={() => setView("register")}>
            Sign Up
          </span>
        </p>
      </div>
    );
  }

  if (view === "register" && !user) {
    return (
      <div style={styles.container}>
        <h2>Sign Up</h2>
        {error && <p style={styles.error}>{error}</p>}
        <form onSubmit={handleRegister} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>
        <p style={styles.text}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => setView("login")}>
            Login
          </span>
        </p>
      </div>
    );
  }

  // Account View
  if (view === "account" && user) {
    const isAdminCandidate = user.email === adminEmail;

    return (
      <div style={{ ...styles.container, textAlign: "center", color: "darkcyan" }}>
        <h2 style={{ color: "blue" }}>👤 My Account</h2>
        <p>
          Welcome, <strong>{user.email}</strong>
        </p>
        <p>Manage your profile, sign in, and view account details here.</p>

        {/* Admin Link */}
        {isAdminCandidate && (
          <div style={{ margin: "20px 0" }}>
            <a
              href="/admin"
              style={{ color: "darkcyan", textDecoration: "underline" }}
            >
              Go to Admin Dashboard
            </a>
          </div>
        )}

        <button
          onClick={() => setShowLogoutModal(true)}
          style={styles.logoutButton}
        >
          Logout
        </button>

        {/* Logout Confirmation Modal */}
        {showLogoutModal && (
          <div style={styles.modalOverlay}>
            <div style={styles.modal}>
              <p>Are you sure you want to logout?</p>
              <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <button
                  style={styles.confirmButton}
                  onClick={handleLogout}
                >
                  Yes
                </button>
                <button
                  style={styles.cancelButton}
                  onClick={() => setShowLogoutModal(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
}

// --------------------
// Inline Styling
// --------------------
const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    textAlign: "center",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 0 8px rgba(0,0,0,0.1)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    background: "darkcyan",
    color: "#fff",
    cursor: "pointer",
  },
  logoutButton: {
    padding: "10px 20px",
    background: "darkcyan",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
  text: { marginTop: "15px" },
  link: { color: "darkcyan", cursor: "pointer", textDecoration: "underline" },
  error: { color: "red" },

  // Modal styles
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modal: {
    backgroundColor: "#fff",
    padding: "30px 20px",
    borderRadius: "10px",
    textAlign: "center",
    minWidth: "280px",
  },
  confirmButton: {
    padding: "10px 20px",
    backgroundColor: "darkcyan",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "10px 20px",
    backgroundColor: "lightgray",
    color: "#000",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Account;
