import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase.js";

const adminUid = import.meta.env.VITE_FIREBASE_ADMIN_UID?.trim();

/** @typedef {{ user: import("firebase/auth").User | null, isAdmin: boolean, loading: boolean }} AuthSession */
/** @type {AuthSession} */
const initialSession = { user: null, isAdmin: false, loading: Boolean(auth) };
const AuthContext = createContext(initialSession);

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(initialSession);

  useEffect(() => {
    if (!auth) return;

    return onAuthStateChanged(auth, (user) => {
      setSession({ user, isAdmin: Boolean(user && adminUid && user.uid === adminUid), loading: false });
    });
  }, []);

  return <AuthContext.Provider value={session}>{children}</AuthContext.Provider>;
}
