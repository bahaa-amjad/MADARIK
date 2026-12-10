import { useEffect, useRef, useState } from "react";

const pages = [
  { path: "/Home.html", label: "الرئيسية" },
  { path: "/react/subjects", label: "موادي" },
  { path: "/madarik-aniqadh.html", label: "مَدارك إنقاذ" },
  { path: "/my-study-plan.html", label: "خطتي الدراسية" },
  { path: "/saved-items.html", label: "المحفوظات" },
  { path: "/level-analysis.html", label: "تحليل المستوى" },
  { path: "/focus-mode.html", label: "وضع التركيز" },
  { path: "/curriculum-search.html", label: "البحث في المنهاج" },
  { path: "/react/challenges", label: "التحديات" },
  { path: "/madarik-lab.html", label: "مختبر مَدارِك" },
  { path: "/notifications.html", label: "الإشعارات" },
  { path: "/react/smart-assistant", label: "المساعد الذكي" },
  { path: "/sponsorships.html", label: "الرعايات" },
  { path: "/react/development-roadmap", label: "خارطة التطوير" },
  { path: "/react/admin-dashboard", label: "لوحة الإدارة" },
  { path: "/personal-profile.html", label: "الملف الشخصي" },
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
  renderLink = (path, label, classes, current) => renderDocumentLink(basePath + path, label, classes, current),
}) {
  const header = useRef(null);
  const menuButton = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPage = pages.find((page) => page.path === pathname);
  const pageTitle = currentPage ? currentPage.label : "لوحتي الدراسية";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  useEffect(() => {
    window.lucide?.createIcons({ root: header.current });
  }, []);
  return (
    <header
      ref={header}
      className="fixed top-0 left-0 right-0 z-10 max-h-[85dvh] md:max-h-40 overflow-y-auto p-3 bg-[#142847] text-white [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-white"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="flex flex-wrap justify-between items-center gap-2">
        <div>
          <span>مَدارِك / </span>
          <span className="md:hidden">{pageTitle}</span>
          <span className="hidden md:inline">لوحتي الدراسية</span>
        </div>

        <button type="button" ref={menuButton} aria-controls="madarik-navigation"
          aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden min-h-11 rounded border border-[#D2DCEA] px-3">
          {menuOpen ? "إغلاق القائمة" : "القائمة"}
        </button>
        <div className="hidden md:flex items-center gap-4">
          <div>
            <input
              type="text"
              placeholder="ابحث عن مادة أو درس"
              aria-label="ابحث عن مادة أو درس"
              className="bg-white text-[#1E293B] placeholder:text-[#52647A] w-40 border border-[#D2DCEA] rounded p-2"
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
              href={basePath + "/personal-profile.html"}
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
        className={`${menuOpen ? "grid" : "hidden"} md:grid grid-cols-2 md:grid-cols-6 lg:grid-cols-9 gap-1 mt-2 text-sm md:text-xs`}
      >
        {pages.map(({ path, label }) => {
          const current = path === pathname;
          const classes = "flex min-h-11 items-center justify-center rounded p-1 text-center hover:bg-[#1D46AD] aria-[current=page]:bg-[#EAF1FF] aria-[current=page]:text-[#2459DB] md:block md:min-h-0";
          return renderLink(path, label, classes, current);
        })}
      </nav>
    </header>
  );
}
