// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCxXjiltwxeDi6SOhgs1D1NdPqNhSpx3Co",
  authDomain: "brian-duuka-shop.firebaseapp.com",
  projectId: "brian-duuka-shop",
  storageBucket: "brian-duuka-shop.firebasestorage.app",
  messagingSenderId: "438882891578",
  appId: "1:438882891578:web:a21325d8ef501029a5c203",
  measurementId: "G-LZMLX5QF8X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);



