import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid),   // ✅ Only fetch this user’s orders
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(q);
        const orderList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOrders(orderList);
      } else {
        setOrders([]); // No user logged in
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <p>Loading orders...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "darkcyan" }}>📦 Order History</h2>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>Order #{order.id}</h3>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Date:</strong> {order.createdAt?.toDate().toLocaleString()}</p>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.name} (x{item.quantity}) — UGX{" "}
                  {(item.price * item.quantity).toLocaleString()}
                </li>
              ))}
            </ul>
            <h4>Total: UGX {order.total.toLocaleString()}</h4>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
