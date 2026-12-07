import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

// الصفحة الرئيسية لسا HTML
if (window.location.pathname === "/") {
  window.location.href = "/Home.html";
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
