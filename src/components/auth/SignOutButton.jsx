import { useState } from "react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router";
import { auth } from "../../auth/firebase.js";

export default function SignOutButton({ className = "" }) {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setBusy(true);
    setError("");
    try {
      await signOut(auth);
      navigate("/", { replace: true });
    } catch {
      setError("تعذّر تسجيل الخروج. جرّب مرة ثانية.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" className={className} onClick={handleSignOut} disabled={busy}>تسجيل الخروج</button>
      {error && <p role="alert" className="mt-1 text-sm">{error}</p>}
    </div>
  );
}
