import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { Link, Navigate } from "react-router";
import { auth } from "../auth/firebase.js";
import { useAuth } from "../auth/AuthProvider.jsx";
import { panelClasses, primaryButtonClasses } from "../styles/tailwindClasses.js";

const inputClasses = "mt-1 block w-full rounded-lg border border-[#D2DCEA] px-3 py-2";
const messages = {
  "auth/email-already-in-use": "هذا البريد مسجّل. جرّب تسجيل الدخول.",
  "auth/invalid-email": "تأكد من كتابة البريد الإلكتروني بشكل صحيح.",
  "auth/invalid-credential": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth/user-not-found": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth/wrong-password": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  "auth/weak-password": "استخدم كلمة مرور من ستة أحرف على الأقل.",
  "auth/password-does-not-meet-requirements": "كلمة المرور ما بتطابق شروط مشروع Firebase.",
  "auth/too-many-requests": "في محاولات كثيرة. جرّب بعد شوي.",
  "auth/network-request-failed": "تعذّر الاتصال. تأكد من الإنترنت وجرّب مرة ثانية.",
  "auth/operation-not-allowed": "تسجيل الدخول بالبريد وكلمة المرور بحاجة للتفعيل في Firebase.",
};

export default function AuthPage({ register = false }) {
  const { user, isAdmin, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const title = register ? "إنشاء حساب" : "تسجيل الدخول";

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const authenticate = register ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
      await authenticate(auth, email.trim(), password);
    } catch (error) {
      setError(messages[error.code] || "تعذّر إكمال العملية. جرّب مرة ثانية.");
      setBusy(false);
    }
  }

  if (loading) return <main dir="rtl" className="madarik-page"><p role="status">جاري التحقق من تسجيل الدخول…</p></main>;
  if (user) return <Navigate to={isAdmin ? "/react/admin-dashboard" : "/"} replace />;

  return (
    <main dir="rtl" className="madarik-page">
      <section aria-labelledby="auth-title" className={panelClasses + " mx-auto max-w-md"}>
        <h1 id="auth-title">{title}</h1>
        {!auth && <p role="alert" className="mt-3 text-sm text-[#B91C1C]">تسجيل الدخول بحاجة لإعداد Firebase.</p>}
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4">
          <label className="text-sm font-bold">البريد الإلكتروني
            <input className={inputClasses} type="email" autoComplete="username" dir="ltr" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label className="text-sm font-bold">كلمة المرور
            <input className={inputClasses} type="password" autoComplete={register ? "new-password" : "current-password"} minLength={register ? 6 : undefined} value={password} onChange={(event) => setPassword(event.target.value)} required />
          </label>
          {error && <p role="alert" className="text-sm text-[#B91C1C]">{error}</p>}
          <button type="submit" className={primaryButtonClasses + " px-4 disabled:opacity-50"} disabled={!auth || busy}>{busy ? "جاري التحقق…" : title}</button>
        </form>
        <Link to={register ? "/login" : "/register"} className="mt-4 inline-block text-sm font-bold text-[#2459DB] underline">{register ? "عندك حساب؟ سجّل الدخول" : "أول مرة؟ أنشئ حساب"}</Link>
      </section>
    </main>
  );
}
