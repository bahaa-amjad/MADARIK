import {
  useEffect,
  useState,
} from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  Navigate,
  Link,
} from "react-router";
import {
  isAdminAuthenticated,
  subscribeToAdminAuth,
} from "./auth/adminAuth.js";
import Subjects from "./pages/Subjects";
import SmartAssistant from "./pages/SmartAssistant";
import Challenges from "./pages/Challenges";

import Header from "./pages/Sticky-Header.jsx";
import Scholarships from "./pages/scholarships.jsx";
import AdminDashboard from "./pages/admin-dashboard.jsx";
import DevelopmentRoadmap from "./pages/development-roadmap.jsx";
import Home from "./pages/Home.jsx";
import ProfilePage from "./pages/Profile.jsx";
import RescuePage from "./pages/madarik-aniqadh.jsx";
import SavedItemsPage from "./pages/SavedItems.jsx";
import LevelAnalysis from "./pages/LevelAnalysis.jsx";
import Notifications from "./pages/Notifications.jsx";
import Sponsorships from "./pages/Sponsorships.jsx";

import MyStudyPlan from "./pages/MyStudyPlan.jsx";
import KnowledgeLab from "./pages/KnowledgeLab.jsx";
import CurriculumSearch from "./pages/CurriculumSearch.jsx";

function PageRoutes() {
  const { pathname, search, hash } = useLocation();
  const [isAdmin, setIsAdmin] = useState(isAdminAuthenticated);

  useEffect(() => subscribeToAdminAuth(setIsAdmin), []);

  return (
    <>
      <div id="header">
        <Header
          pathname={pathname}
          basePath={import.meta.env.BASE_URL.slice(0, -1)}
          isAdmin={isAdmin}
          renderLink={(
            path: string,
            label: string,
            classes: string,
            current: boolean,
          ) =>
            path.startsWith("/react/") ? (
              <Link
                key={path}
                to={path}
                className={classes}
                aria-current={current ? "page" : undefined}
              >
                {label}
              </Link>
            ) : (
              <a
                key={path}
                href={import.meta.env.BASE_URL + path.slice(1)}
                className={classes}
                aria-current={current ? "page" : undefined}
              >
                {label}
              </a>
            )
          }
        />
      </div>
      <Routes>
        <Route path="/react/scholarships" element={<Scholarships />} />
        <Route path="/react/saved-items" element={<SavedItemsPage />} />
        <Route path="/react/madarik-aniqadh" element={<RescuePage />} />
        <Route path="/react/personal-profile" element={<ProfilePage />} />
        <Route
          path="/react/admin-dashboard"
          element={
            isAdmin ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/react/personal-profile" replace />
            )
          }
        />
        <Route path="/react/level-analysis" element={<LevelAnalysis />} />
        <Route path="/react/notifications" element={<Notifications />} />
        <Route path="/react/sponsorships" element={<Sponsorships />} />
        <Route
          path="/react/development-roadmap"
          element={<DevelopmentRoadmap />}
        />
        {["scholarships", "admin-dashboard", "development-roadmap", "saved-items", "madarik-aniqadh", "personal-profile", "my-study-plan", "madarik-lab", "curriculum-search"].map(
          (name) => (
            <Route
              key={name}
              path={"/" + name}
              element={
                <Navigate
                  to={"/react/" + name + search + hash}
                  replace
                />
              }
            />
          ),
        )}

        <Route path="/" element={<Home />} />
        <Route path="/index.html" element={<Home />} />
        <Route path="/Home.html" element={<Home />} />
        <Route path="/react/subjects" element={<Subjects />} />
        <Route path="/react/smart-assistant" element={<SmartAssistant />} />
        <Route path="/react/challenges" element={<Challenges />} />
        <Route path="/react/my-study-plan" element={<MyStudyPlan />} />
        <Route path="/react/madarik-lab" element={<KnowledgeLab />} />
        <Route path="/react/curriculum-search" element={<CurriculumSearch />} />
        <Route
          path="*"
          element={
            <main className="mt-40 p-6">
              <h1>الصفحة غير موجودة</h1>
              <a href={import.meta.env.BASE_URL + "Home.html"}>العودة إلى الرئيسية</a>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <PageRoutes />
    </BrowserRouter>
  );
}
