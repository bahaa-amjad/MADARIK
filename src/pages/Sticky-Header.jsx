import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import useToggle from "../hooks/useToggle.js";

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

function renderDocumentLink(path, label, classes, current) {
  return (
    <a
      key={path}
      href={path}
      className={classes}
      aria-current={current ? "page" : undefined}
    >
      {label}
    </a>
  );
}

export default function Header({
  basePath = "",
  pathname = window.location.pathname.slice(basePath.length),
  isAdmin = false,
  renderLink = (path, label, classes, current) => renderDocumentLink(basePath + path, label, classes, current),
}) {
  const header = useRef(null);
  const menuButton = useRef(null);
  const { isOpen: menuOpen, toggle: toggleMenu, setIsOpen: setMenuOpen } = useToggle();
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const currentPath = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const activePath = currentPath === "/" || currentPath === "/index.html" ? "/home.html" : currentPath;
  const currentPage = pages.find((page) => page.path.toLowerCase() === activePath);
  const pageTitle = currentPage ? currentPage.label : "لوحتي الدراسية";

  function handleSearchKeyDown(event) {
    if (
      event.key !== "Enter" ||
      event.nativeEvent.isComposing ||
      event.keyCode === 229
    ) {
      return;
    }

    event.preventDefault();
    const query = searchValue.trim();
    navigate({
      pathname: "/react/curriculum-search",
      search: query ? `?q=${encodeURIComponent(query)}` : "",
    });
    setMenuOpen(false);
  }

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);
  useEffect(() => {
    window.lucide?.createIcons({ root: header.current });
  }, []);
  return (
    <header
      ref={header}
      className="fixed inset-x-0 top-0 z-30 max-h-[90dvh] overflow-x-hidden overflow-y-auto border-b border-white/10 bg-[#142847] px-4 py-3 text-white shadow-lg shadow-[#142847]/10 md:px-6 md:py-3 lg:max-h-40 lg:px-8 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 break-words text-sm sm:text-base">
          <span className="font-bold">مَدارِك / </span>
          <span className="lg:hidden">{pageTitle}</span>
          <span className="hidden lg:inline">لوحتي الدراسية</span>
        </div>

        <button type="button" ref={menuButton} aria-controls="madarik-navigation"
          aria-expanded={menuOpen} onClick={toggleMenu}
          className="min-h-11 shrink-0 rounded-xl border border-white/25 px-4 text-sm font-bold transition-colors hover:bg-white/10 lg:hidden">
          {menuOpen ? "إغلاق القائمة" : "القائمة"}
        </button>
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-4">
          <div>
            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="ابحث عن مادة أو درس"
              aria-label="ابحث عن مادة أو درس"
              className="bg-white text-[#1E293B] placeholder:text-[#52647A] w-40 rounded-lg border border-[#D2DCEA] p-2 text-sm xl:w-56"
            />
          </div>

          <div>
            <a
              href={basePath + "/notifications.html"}
              aria-label="الإشعارات"
              className="block p-2 hover:bg-[#1D46AD]"
            >
              <i data-lucide="bell" className="w-4 h-4" aria-hidden="true"></i>
            </a>
          </div>

          <div>
            <a
              href={basePath + "/react/personal-profile"}
              aria-label="الملف الشخصي"
              className="block p-2 hover:bg-[#1D46AD]"
            >
              <i
                data-lucide="user-round"
                className="w-4 h-4"
                aria-hidden="true"
              ></i>
            </a>
          </div>
        </div>
      </div>
      <nav
        id="madarik-navigation"
        aria-label="صفحات مدارك"
        onClick={(event) => {
          if (event.target.closest("a")) setMenuOpen(false);
        }}
        className={`${menuOpen ? "grid" : "hidden"} mt-3 max-h-[65dvh] grid-cols-2 gap-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-2 text-sm sm:grid-cols-3 md:grid-cols-4 lg:grid lg:max-h-none lg:grid-cols-8 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:text-xs`}
      >
        {pages.filter(({ path }) => isAdmin || path !== "/react/admin-dashboard").map(({ path, label }) => {
          const current = path === currentPage?.path;
          const classes = "flex min-h-11 items-center justify-center rounded-xl px-2 py-2 text-center font-medium leading-relaxed break-words transition-colors hover:bg-white/10 aria-[current=page]:bg-[#EAF1FF] aria-[current=page]:font-bold aria-[current=page]:text-[#2459DB] lg:min-h-8 lg:rounded-lg lg:px-1";
          return renderLink(path, label, classes, current);
        })}
      </nav>
    </header>
  );
}
