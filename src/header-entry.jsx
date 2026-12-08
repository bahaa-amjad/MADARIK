import { createRoot } from "react-dom/client";
import Header from "./pages/Sticky-Header.jsx";
const host = document.getElementById("header");
if (host) createRoot(host).render(<Header />);
