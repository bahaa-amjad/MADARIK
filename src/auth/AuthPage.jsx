import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { Navigate } from "react-router";
import { auth } from "./firebase.js";
import { useAuth } from "./AuthProvider.jsx";

const inputClasses = "block w-full rounded border p-2";

export default function AuthPage() {
  const { user, isAdmin, loading } = useAuth();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const message = auth ? error : "تسجيل الدخول بحاجة لإعداد Firebase.";

  async function login(event) {
    event.preventDefault();
    if (!auth || pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setError("");
    setPending(true);
    try {
      await signInWithEmailAndPassword(auth, data.get("email").trim(), data.get("password"));
    } catch {
      form.elements.namedItem("password").value = "";
      setError("تعذّر تسجيل الدخول.");
    } finally {
      setPending(false);
    }
  }

  if (loading) return <main dir="rtl" className="madarik-page"><p role="status">جاري التحقق من تسجيل الدخول…</p></main>;
  if (user) return <Navigate to={isAdmin ? "/react/admin-dashboard" : "/"} replace />;

  return (
    <main dir="rtl" className="madarik-page">
      <form onSubmit={login} className="mx-auto grid max-w-sm gap-3 rounded bg-white p-4">
        <h1 id="auth-title">تسجيل الدخول</h1>
        <label>البريد الإلكتروني
          <input className={inputClasses} type="email" name="email" autoComplete="username" dir="ltr" required />
        </label>
        <label>كلمة المرور
          <input className={inputClasses} type="password" name="password" autoComplete="current-password" required />
        </label>
        {message && <p role="alert" className="text-red-700">{message}</p>}
        <button type="submit" className="rounded bg-primary p-2 text-white disabled:opacity-50" disabled={!auth || pending}>دخول</button>
      </form>
    </main>
  );
}
