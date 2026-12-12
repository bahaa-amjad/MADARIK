import { useState } from "react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router";
import { auth } from "./firebase.js";

export default function SignOutButton({ className = "" }) {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");

  async function handleSignOut() {
    setStatus("pending");
    try {
      await signOut(auth);
      navigate("/", { replace: true });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <button type="button" className={className} onClick={handleSignOut} disabled={status === "pending"}>تسجيل الخروج</button>
      {status === "error" && <p role="alert" className="mt-1 text-sm">تعذّر تسجيل الخروج. جرّب مرة ثانية.</p>}
    </div>
  );
}
