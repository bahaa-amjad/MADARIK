import { useEffect, useRef } from "react";
import useToggle from "../hooks/useToggle.js";
import HeaderNavigation from "../components/header/HeaderNavigation.jsx";
import HeaderTools from "../components/header/HeaderTools.jsx";

const pages = [
  { path: "/Home.html", label: "الرئيسية" },
  { path: "/react/subjects", label: "موادي" },
  { path: "/react/madarik-aniqadh", label: "مَدارك إنقاذ" },
  { path: "/react/my-study-plan", label: "خطتي الدراسية" },
  { path: "/react/saved-items", label: "المحفوظات" },
  { path: "/react/level-analysis", label: "تحليل المستوى" },
  { path: "/react/curriculum-search", label: "البحث في المنهاج" },
  { path: "/react/challenges", label: "التحديات" },
  { path: "/react/madarik-lab", label: "مختبر مَدارِك" },
  { path: "/react/notifications", label: "الإشعارات" },
  { path: "/react/smart-assistant", label: "المساعد الذكي" },
  { path: "/react/sponsorships", label: "الرعايات" },
  { path: "/react/development-roadmap", label: "خارطة التطوير" },
  { path: "/react/admin-dashboard", label: "لوحة الإدارة" },
  { path: "/react/personal-profile", label: "الملف الشخصي" },
  { path: "/react/scholarships", label: "المنح الدراسية" },
];

const headerClasses = "fixed inset-x-0 top-0 z-30 max-h-[90dvh] overflow-x-hidden overflow-y-auto border-b border-white/10 bg-[#142847] px-4 py-3 text-white shadow-lg shadow-[#142847]/10 md:px-6 md:py-3 lg:max-h-40 lg:px-8 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-white";

function renderDocumentLink(path, label, classes, current) {
  return (
    <a key={path} href={path} className={classes} aria-current={current ? "page" : undefined}>
      {label}
    </a>
  );
}

/** @param {{basePath?: string, pathname?: string, isAdmin?: boolean, accountAction?: import("react").ReactNode, renderLink?: (path: string, label: string, classes: string, current: boolean) => import("react").ReactNode}} props */
export default function Header({
  basePath = "",
  pathname = window.location.pathname.slice(basePath.length),
  isAdmin = false,
  accountAction = null,
  renderLink = (path, label, classes, current) => renderDocumentLink(basePath + path, label, classes, current),
}) {
  const header = useRef(null);
  const menuButton = useRef(null);
  const { isOpen: menuOpen, toggle: toggleMenu, setIsOpen: setMenuOpen } = useToggle();
  const currentPath = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const activePath = currentPath === "/" || currentPath === "/index.html" ? "/home.html" : currentPath;
  const currentPage = pages.find((page) => page.path.toLowerCase() === activePath);
  const pageTitle = currentPage ? currentPage.label : "لوحتي الدراسية";
  const visiblePages = isAdmin ? pages : pages.filter(({ path }) => path !== "/react/admin-dashboard");

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleHeaderKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuButton.current?.focus();
    }
  }

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);
  useEffect(() => {
    window.lucide?.createIcons({ root: header.current });
  }, []);

  return (
    <header ref={header} className={headerClasses} onKeyDown={handleHeaderKeyDown}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 break-words text-sm sm:text-base">
          <span className="font-bold">مَدارِك / </span>
          <span className="lg:hidden">{pageTitle}</span>
          <span className="hidden lg:inline">لوحتي الدراسية</span>
        </div>

        <button type="button" ref={menuButton} aria-controls="madarik-navigation" aria-expanded={menuOpen} onClick={toggleMenu} className="min-h-11 shrink-0 rounded-xl border border-white/25 px-4 text-sm font-bold transition-colors hover:bg-white/10 lg:hidden">
          {menuOpen ? "إغلاق القائمة" : "القائمة"}
        </button>
        <div className="flex shrink-0 items-center gap-2">
          <HeaderTools basePath={basePath} closeMenu={closeMenu} />
          {accountAction}
        </div>
      </div>
      <HeaderNavigation pages={visiblePages} currentPage={currentPage} menuOpen={menuOpen} renderLink={renderLink} closeMenu={closeMenu} />
    </header>
  );
}
