import { initializeApp } from 'firebase/app';
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDd2WAsCCByRA_tOFTBRXXuc6dqmy0FMOA",
  authDomain: "e-food-c9a3b.firebaseapp.com",
  databaseURL: "https://e-food-c9a3b-default-rtdb.firebaseio.com",
  projectId: "e-food-c9a3b",
  storageBucket: "e-food-c9a3b.firebasestorage.app",
  messagingSenderId: "125459222035",
  appId: "1:125459222035:web:a05b7ae2de594bf61c79e6",
  measurementId: "G-SNP40G10F3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
