import { useEffect } from "react";
import { createRoot } from "react-dom/client";

// تعريف مكتبة الأيقونات الموجودة في صفحات HTML.
declare const lucide: {
    createIcons: (options: { root: HTMLElement }) => void;
};

const currentPage = window.location.pathname.split("/").pop() || "Home.html";

// نميز رابط الصفحة المفتوحة بلون بسيط.
function linkClass(fileName: string) {
    const classes = "block p-1 text-center";

    if (fileName === currentPage) {
        return classes + " bg-gray-600";
    }

    return classes + " hover:bg-gray-600";
}

function Header() {
    // نشغل الأيقونات بعد ظهور الهيدر في الصفحة.
    useEffect(() => {
        const element = document.getElementById("header");

        if (element && typeof lucide !== "undefined") {
            lucide.createIcons({ root: element });
        }
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-10 max-h-40 overflow-y-auto p-3 bg-[oklch(55.4%_0.046_257.417)] text-white">

            {/* الجزء العلوي */}
            <div className="flex flex-wrap justify-between items-center gap-2">

                <div>
                    <span>مَدارِك /</span>
                    <span>لَوحتي الدراسية</span>
                </div>

                <div className="flex items-center gap-4">

                    <div>
                        <input type="text"
                            placeholder="ابحث عن مادة او درس..."
                            aria-label="ابحث عن مادة أو درس"
                            className="w-40 border rounded p-2" />
                    </div>

                    <div>
                        {/* الإشعارات */}
                        <a href="notifications.html" aria-label="الإشعارات" className="block p-2 hover:bg-gray-600">
                            <i data-lucide="bell" className="w-4 h-4" aria-hidden="true"></i>
                        </a>
                    </div>

                    <div>
                        {/* الملف الشخصي */}
                        <a href="personal-profile.html" aria-label="الملف الشخصي" className="block p-2 hover:bg-gray-600">
                            <i data-lucide="user-round" className="w-4 h-4" aria-hidden="true"></i>
                        </a>
                    </div>

                </div>
            </div>

            {/* الجزء السفلي */}
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-1 mt-2 text-xs">

                <a href="Home.html" className={linkClass("Home.html")}
                    aria-current={currentPage === "Home.html" ? "page" : undefined}>
                    <span>الرئيسية</span>
                </a>

                <a href="subjects.html" className={linkClass("subjects.html")}
                    aria-current={currentPage === "subjects.html" ? "page" : undefined}>
                    <span>موادي</span>
                </a>

                <a href="madarik-aniqadh.html" className={linkClass("madarik-aniqadh.html")}
                    aria-current={currentPage === "madarik-aniqadh.html" ? "page" : undefined}>
                    <span>مَدارك إنقاذ</span>
                </a>

                <a href="my-study-plan.html" className={linkClass("my-study-plan.html")}
                    aria-current={currentPage === "my-study-plan.html" ? "page" : undefined}>
                    <span>خطتي الدراسية</span>
                </a>

                <a href="saved-items.html" className={linkClass("saved-items.html")}
                    aria-current={currentPage === "saved-items.html" ? "page" : undefined}>
                    <span>المحفوظات</span>
                </a>

                <a href="level-analysis.html" className={linkClass("level-analysis.html")}
                    aria-current={currentPage === "level-analysis.html" ? "page" : undefined}>
                    <span>تحليل المستوى</span>
                </a>

                <a href="focus-mode.html" className={linkClass("focus-mode.html")}
                    aria-current={currentPage === "focus-mode.html" ? "page" : undefined}>
                    <span>وضع التركيز</span>
                </a>

                <a href="curriculum-search.html" className={linkClass("curriculum-search.html")}
                    aria-current={currentPage === "curriculum-search.html" ? "page" : undefined}>
                    <span>البحث في المنهاج</span>
                </a>

                <a href="challenges.html" className={linkClass("challenges.html")}
                    aria-current={currentPage === "challenges.html" ? "page" : undefined}>
                    <span>التحديات</span>
                </a>

                <a href="madarik-lab.html" className={linkClass("madarik-lab.html")}
                    aria-current={currentPage === "madarik-lab.html" ? "page" : undefined}>
                    <span>مختبر مَدارِك</span>
                </a>

                <a href="notifications.html" className={linkClass("notifications.html")}
                    aria-current={currentPage === "notifications.html" ? "page" : undefined}>
                    <span>الإشعارات</span>
                </a>

                <a href="smart-assistant.html" className={linkClass("smart-assistant.html")}
                    aria-current={currentPage === "smart-assistant.html" ? "page" : undefined}>
                    <span>المساعد الذكي</span>
                </a>

                <a href="sponsorships.html" className={linkClass("sponsorships.html")}
                    aria-current={currentPage === "sponsorships.html" ? "page" : undefined}>
                    <span>الرعايات</span>
                </a>

                <a href="development-roadmap.html" className={linkClass("development-roadmap.html")}
                    aria-current={currentPage === "development-roadmap.html" ? "page" : undefined}>
                    <span>خارطة التطوير</span>
                </a>

                <a href="admin-dashboard.html" className={linkClass("admin-dashboard.html")}
                    aria-current={currentPage === "admin-dashboard.html" ? "page" : undefined}>
                    <span>لوحة الإدارة</span>
                </a>

                <a href="personal-profile.html" className={linkClass("personal-profile.html")}
                    aria-current={currentPage === "personal-profile.html" ? "page" : undefined}>
                    <span>الملف الشخصي</span>
                </a>

                <a href="scholarships.html" className={linkClass("scholarships.html")}
                    aria-current={currentPage === "scholarships.html" ? "page" : undefined}>
                    <span>المنح الدراسية</span>
                </a>

            </div>
        </header>
    );
}
// نعرض الهيدر فقط في الصفحات التي تحتوي على مكانه.
const headerElement = document.getElementById("header");

if (headerElement) {
    const root = createRoot(headerElement);
    root.render(<Header />);
}
