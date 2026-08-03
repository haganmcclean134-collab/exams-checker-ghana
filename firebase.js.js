// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  limit,
  updateDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCR5kZex-rokuo3YgX2SCy_AD_XvbE8FLA",
  authDomain: "exams-checker-ghana.firebaseapp.com",
  projectId: "exams-checker-ghana",
  storageBucket: "exams-checker-ghana.firebasestorage.app",
  messagingSenderId: "477647171250",
  appId: "1:477647171250:web:371421f41ab0587b0c23ab",
  measurementId: "G-B3CW57MFVF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore Database
const db = getFirestore(app);

// Export database
export { db, collection, addDoc, getDocs, query, where, limit, updateDoc, doc };