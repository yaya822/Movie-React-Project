import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyARY8HfCTLuRqgC0kMqApLv7grgNbirUYA",
  authDomain: "react-school-project-8e9aa.firebaseapp.com",       
  projectId: "react-school-project-8e9aa",
  storageBucket: "react-school-project-8e9aa.firebasestorage.app", 
  messagingSenderId: "257302555154",
  appId: "1:257302555154:web:a08331a25a9316a8c242cb",
  measurementId: "G-VMTRF4ET79"
};

// ✅ Évite l'erreur "App already exists"
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();