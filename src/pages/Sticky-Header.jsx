import { useEffect, useRef } from "react";
const pages = [
  ["/Home.html", "الرئيسية"],
  ["/react/subjects", "موادي"],
  ["/madarik-aniqadh.html", "مَدارك إنقاذ"],
  ["/my-study-plan.html", "خطتي الدراسية"],
  ["/saved-items.html", "المحفوظات"],
  ["/level-analysis.html", "تحليل المستوى"],
  ["/focus-mode.html", "وضع التركيز"],
  ["/curriculum-search.html", "البحث في المنهاج"],
  ["/react/challenges", "التحديات"],
  ["/madarik-lab.html", "مختبر مَدارِك"],
  ["/notifications.html", "الإشعارات"],
  ["/react/smart-assistant", "المساعد الذكي"],
  ["/sponsorships.html", "الرعايات"],
  ["/react/development-roadmap", "خارطة التطوير"],
  ["/react/admin-dashboard", "لوحة الإدارة"],
  ["/personal-profile.html", "الملف الشخصي"],
  ["/react/scholarships", "المنح الدراسية"],
];

function documentLink(path, label, classes, current) {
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
  pathname = window.location.pathname,
  renderLink = documentLink,
}) {
  const header = useRef(null);
  useEffect(() => {
    window.lucide?.createIcons({ root: header.current });
  }, []);
  return (
    <header
      ref={header}
      className="fixed top-0 left-0 right-0 z-10 max-h-40 overflow-y-auto p-3 bg-[oklch(55.4%_0.046_257.417)] text-white"
    >
      <div className="flex flex-wrap justify-between items-center gap-2">
        <div>
          <span>مَدارِك / </span>
          <span>لوحتي الدراسية</span>
        </div>

        <div className="flex items-center gap-4">
          <div>
            <input
              type="text"
              placeholder="ابحث عن مادة أو درس"
              aria-label="ابحث عن مادة أو درس"
              className="w-40 border rounded p-2"
            />
          </div>

          <div>
            <a
              href="/notifications.html"
              aria-label="الإشعارات"
              className="block p-2 hover:bg-gray-600"
            >
              <i data-lucide="bell" className="w-4 h-4" aria-hidden="true"></i>
            </a>
          </div>

          <div>
            <a
              href="/personal-profile.html"
              aria-label="الملف الشخصي"
              className="block p-2 hover:bg-gray-600"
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
        aria-label="صفحات مدارك"
        className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-1 mt-2 text-xs"
      >
        {pages.map(([path, label]) => {
          const current = path === pathname;
          const classes =
            "block p-1 text-center " +
            (current ? "bg-gray-600" : "hover:bg-gray-600");
          return renderLink(path, label, classes, current);
        })}
      </nav>
    </header>
  );
}
