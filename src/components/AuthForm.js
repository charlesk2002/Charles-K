import React from "react";

function AuthForm() {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", margin: "20px auto", width: "300px", borderRadius: "8px" }}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <input type="password" placeholder="Password" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <button style={{ width: "100%", padding: "8px" }}>Login</button>
      <h2 style={{ marginTop: "20px" }}>Register</h2>
      <input type="text" placeholder="Full Name" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <input type="email" placeholder="Email" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <input type="password" placeholder="Password" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />
      <button style={{ width: "100%", padding: "8px" }}>Register</button>
    </div>
  );
}

export default AuthForm;
