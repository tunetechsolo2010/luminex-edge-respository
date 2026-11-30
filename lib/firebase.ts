import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, browserLocalPersistence, setPersistence } from "firebase/auth";

// Firebase Web configuration is public client configuration, not a server secret.
// Environment variables may override these values, but the site now has a working
// project configuration even when Netlify/GitHub build variables are not supplied.
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyBSx8m4V6m_Dkwr_vz1zzlqdrVAlj7hT3M",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "ericodial.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "ericodial",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "ericodial.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "579759624707",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:579759624707:web:78a5bcb491e45a4f9c7436",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-0BG202CRDP",
};

export const firebaseReady = Boolean(config.apiKey && config.authDomain && config.projectId && config.appId);
export const app = firebaseReady ? (getApps().length ? getApp() : initializeApp(config)) : null;
export const auth = app ? getAuth(app) : null;

// Keep the browser session available across page navigation/reloads.
if (auth && typeof window !== "undefined") {
  void setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error("Firebase persistence setup failed:", error);
  });
}
