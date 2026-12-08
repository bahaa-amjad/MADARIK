import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router";
import Subjects from "./pages/Subjects";
import SmartAssistant from "./pages/SmartAssistant";
import Challenges from "./pages/Challenges";

const documents = [
  "admin-dashboard.html",
  "curriculum-search.html",
  "development-roadmap.html",
  "focus-mode.html",
  "Home.html",
  "level-analysis.html",
  "madarik-aniqadh.html",
  "madarik-lab.html",
  "my-study-plan.html",
  "notifications.html",
  "personal-profile.html",
  "saved-items.html",
  "scholarships.html",
  "sponsorships.html",
];

function OpenDocument({ file }: { file: string }) {
  const { search, hash } = useLocation();
  const url = "/" + file + search + hash;
  useEffect(() => {
    window.location.replace(url);
  }, [url]);
  return <a href={url}>فتح الصفحة</a>;
}

function PageRoutes() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.dispatchEvent(new Event("madarik:navigation"));
  }, [pathname]);

  useEffect(() => {
    const header = document.getElementById("header");
    function followLink(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.origin !== location.origin || !link.pathname.startsWith("/react/")) return;
      event.preventDefault();
      navigate(link.pathname + link.search + link.hash);
    }
    header?.addEventListener("click", followLink);
    return () => header?.removeEventListener("click", followLink);
  }, [navigate]);

  return (
    <Routes>
      <Route path="/" element={<OpenDocument file="Home.html" />} />
      <Route path="/index.html" element={<OpenDocument file="Home.html" />} />
      <Route path="/react/subjects" element={<Subjects />} />
      <Route path="/react/smart-assistant" element={<SmartAssistant />} />
      <Route path="/react/challenges" element={<Challenges />} />
      {documents.map((file) => (
        <Route
          key={file}
          path={"/" + file.slice(0, -5).toLowerCase()}
          element={<OpenDocument file={file} />}
        />
      ))}
      <Route
        path="*"
        element={
          <main className="mt-40 p-6">
            <h1>الصفحة غير موجودة</h1>
            <a href="/Home.html">العودة إلى الرئيسية</a>
          </main>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PageRoutes />
    </BrowserRouter>
  );
}
