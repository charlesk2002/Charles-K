import React, { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { getAuth, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";

export default function AdminRoute({ children }) {
  const auth = getAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [needsReauth, setNeedsReauth] = useState(() => {
    return sessionStorage.getItem("adminAuthed") !== "true";
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [authenticating, setAuthenticating] = useState(false);

  const adminEmail = process.env.REACT_APP_ADMIN_EMAIL;

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  if (loading) return <p>Loading...</p>;
  if (!user || user.email !== adminEmail) return <Navigate to="/" replace />;

  const handleReauth = async (e) => {
    e.preventDefault();
    setAuthenticating(true);
    setError("");
    try {
      const cred = EmailAuthProvider.credential(user.email, password);
      await reauthenticateWithCredential(user, cred);
      setNeedsReauth(false);
      sessionStorage.setItem("adminAuthed", "true");
    } catch (err) {
      console.error(err);
      setError("Reauthentication failed. Check your password.");
    } finally {
      setAuthenticating(false);
      setPassword("");
    }
  };

  if (needsReauth) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h2>Admin Access Required</h2>
        <p>Enter your password to access the admin dashboard.</p>
        <form
          onSubmit={handleReauth}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "300px",
            margin: "0 auto",
          }}
        >
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={authenticating}>
            {authenticating ? "Checking..." : "Confirm"}
          </button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    );
  }

  return children;
}
