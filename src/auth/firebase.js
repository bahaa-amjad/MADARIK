import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const madarikConfig = {
  apiKey: "AIzaSyAPRCN4wntubgjELK6S0eNd3rO5jcJRDZY",
  authDomain: "wep1-eea95.firebaseapp.com",
  projectId: "wep1-eea95",
  appId: "1:43613993728:web:ebe7811ca317906b3c11e5",
};

const customConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const firebaseConfig = Object.values(customConfig).some(Boolean) ? customConfig : madarikConfig;

const madarikAdminUid = "utWJdx6x4cTJACjfqM3JVThbXUK2";
export const adminUid = import.meta.env.VITE_FIREBASE_ADMIN_UID?.trim() ||
  (firebaseConfig.projectId === madarikConfig.projectId ? madarikAdminUid : "");

export const auth = Object.values(firebaseConfig).every(Boolean)
  ? getAuth(initializeApp(firebaseConfig))
  : null;
