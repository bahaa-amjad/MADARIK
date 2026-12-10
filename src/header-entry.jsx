import { createRoot } from "react-dom/client";
import Header from "./pages/Sticky-Header.jsx";
const host = document.getElementById("header");
const basePath = window.location.pathname.replace(/\/[^/]*$/, "");
if (host) createRoot(host).render(<Header basePath={basePath} />);
