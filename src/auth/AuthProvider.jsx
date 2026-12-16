import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { adminUid, auth } from "./firebase.js";

const AuthContext = createContext({ user: null, isAdmin: false, loading: Boolean(auth) });

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));
  const isAdmin = Boolean(user && user.uid === adminUid);

  useEffect(() => {
    if (!auth) return;

    return onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
  }, []);

  return <AuthContext.Provider value={{ user, loading, isAdmin }}>{children}</AuthContext.Provider>;
}
