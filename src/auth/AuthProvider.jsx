import { createContext, useContext, useEffect, useState } from "react";
import { getIdTokenResult, onIdTokenChanged } from "firebase/auth";
import { auth } from "./firebase.js";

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

    let active = true;
    let latest = 0;
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (!active) return;
      const update = ++latest;
      if (!user) {
        setSession({ user: null, isAdmin: false, loading: false });
        return;
      }

      setSession((previous) => previous.user?.uid === user.uid ? previous : initialSession);

      let isAdmin = false;
      try {
        const token = await getIdTokenResult(user);
        isAdmin = token.claims.admin === true;
      } catch {
        // A role is granted only when it can be verified.
      }

      if (active && update === latest && auth.currentUser === user) {
        setSession({ user, isAdmin, loading: false });
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return <AuthContext.Provider value={session}>{children}</AuthContext.Provider>;
}
