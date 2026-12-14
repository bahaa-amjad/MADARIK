import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  Navigate,
  Link,
} from "react-router";
import AuthProvider, { useAuth } from "./auth/AuthProvider.jsx";
import AuthPage from "./auth/AuthPage.jsx";
import SignOutButton from "./auth/SignOutButton.jsx";
import Subjects from "./pages/Subjects";
import SmartAssistant from "./pages/SmartAssistant";
import Challenges from "./pages/Challenges";

import Header from "./components/header/Sticky-Header.jsx";
import Scholarships from "./components/scholarships/scholarships.jsx";
import AdminDashboard from "./components/admin/admin-dashboard.jsx";
import DevelopmentRoadmap from "./components/roadmap/development-roadmap.jsx";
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
  const { user, isAdmin, loading } = useAuth();
  const accountClasses = "shrink-0 rounded-lg border border-white/25 px-2 py-2 text-xs font-bold hover:bg-white/10 sm:px-3";
  const accountAction = loading ? null : user ? (
    <SignOutButton className={accountClasses} />
  ) : (
    <Link to="/login" className={accountClasses}>تسجيل الدخول</Link>
  );

  return (
    <>
      <div id="header">
        <Header
          pathname={pathname}
          basePath={import.meta.env.BASE_URL.slice(0, -1)}
          isAdmin={isAdmin}
          accountAction={accountAction}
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
        <Route path="/login" element={<AuthPage key="login" />} />
        <Route path="/register" element={<AuthPage key="register" register />} />
        <Route path="/react/scholarships" element={<Scholarships />} />
        <Route path="/react/saved-items" element={<SavedItemsPage />} />
        <Route path="/react/madarik-aniqadh" element={<RescuePage />} />
        <Route path="/react/personal-profile" element={<ProfilePage />} />
        <Route
          path="/react/admin-dashboard"
          element={
            <AdminRoute />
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

function AdminRoute() {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return <main dir="rtl" className="madarik-page"><p role="status">جاري التحقق من الصلاحية…</p></main>;
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) {
    return (
      <main dir="rtl" className="madarik-page">
        <h1>لوحة الإدارة</h1>
        <p className="mt-2">حسابك ما عنده صلاحية إدارة.</p>
        <Link to="/" className="mt-4 inline-block text-[#2459DB] underline">العودة للرئيسية</Link>
      </main>
    );
  }

  return <AdminDashboard />;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <PageRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
