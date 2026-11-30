import React from "react";
import { createRoot } from "react-dom/client";
function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-10 p-3 bg-[oklch(55.4%_0.046_257.417)] text-white">

            {/* الجزء العلوي */}
            <div className="flex justify-between items-center">

                <div>
                    <span>مَدارِك /</span>
                    <span>لَوحتي الدراسية</span>
                </div>

                <div className="flex items-center gap-4">

                    <div>
                        <input type="text"
                            placeholder="ابحث عن مادة او درس..."
                            className="border rounded p-2" />
                    </div>

                    <div>
                        {/* الإشعارات */}
                    </div>

                    <div>
                        {/* الملف الشخصي */}
                    </div>

                </div>
            </div>

            {/* الجزء السفلي */}
            <div className="flex gap-2 mt-2 overflow-x-auto whitespace-nowrap">

                <a href="Home.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="house" className="w-4 h-4"></i>
                    <span>الرئيسية</span>
                </a>

                <a href="subjects.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="book" className="w-4 h-4"></i>
                    <span>موادي</span>
                </a>

                <a href="madarik-aniqadh.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="book-open" className="w-4 h-4"></i>
                    <span>مَدارك إنقاذ</span>
                </a>

                <a href="my-study-plan.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="clipboard-list" className="w-4 h-4"></i>
                    <span>خطتي الدراسية</span>
                </a>

                <a href="saved-items.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="bookmark" className="w-4 h-4"></i>
                    <span>المحفوظات</span>
                </a>

                <a href="level-analysis.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="chart-no-axes-column" className="w-4 h-4"></i>
                    <span>تحليل المستوى</span>
                </a>

                <a href="focus-mode.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="target" className="w-4 h-4"></i>
                    <span>وضع التركيز</span>
                </a>

                <a href="curriculum-search.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="search" className="w-4 h-4"></i>
                    <span>البحث في المنهاج</span>
                </a>

                <a href="challenges.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="award" className="w-4 h-4"></i>
                    <span>التحديات</span>
                </a>

                <a href="madarik-lab.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="flask-conical" className="w-4 h-4"></i>
                    <span>مختبر مَدارِك</span>
                </a>

                <a href="notifications.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="bell" className="w-4 h-4"></i>
                    <span>الإشعارات</span>
                </a>

                <a href="smart-assistant.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="message-square" className="w-4 h-4"></i>
                    <span>المساعد الذكي</span>
                </a>

                <a href="sponsorships.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="users" className="w-4 h-4"></i>
                    <span>الرعايات</span>
                </a>

                <a href="development-roadmap.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="map" className="w-4 h-4"></i>
                    <span>خارطة التطوير</span>
                </a>

                <a href="admin-dashboard.html" className="flex items-center gap-1 p-2 bg-gray-600">
                    <i data-lucide="layout-dashboard" className="w-4 h-4"></i>
                    <span>لوحة الإدارة</span>
                </a>

                <a href="personal-profile.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="user-round" className="w-4 h-4"></i>
                    <span>الملف الشخصي</span>
                </a>

                <a href="scholarships.html" className="flex items-center gap-1 p-2 hover:bg-gray-600">
                    <i data-lucide="graduation-cap" className="w-4 h-4"></i>
                    <span>المنح الدراسية</span>
                </a>

            </div>
        </header>
    );
}
const root = createRoot(document.getElementById("header")!);
root.render(<Header />);