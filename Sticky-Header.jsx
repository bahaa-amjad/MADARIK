import React from "react";
import { createRoot } from "react-dom/client";

function Header() {

    return (
        <header className="fixed top-0 left-0 right-0 z-10 max-h-40 overflow-y-auto p-3 bg-gray-500 text-white">

            {/* الجزء العلوي */}
            <div className="flex flex-wrap justify-between items-center gap-2">

                <div>
                    <span>مَدارِك / </span>
                    <span>لَوحتي الدراسية</span>
                </div>

                <div className="flex items-center gap-4">

                    <input type="text"placeholder="ابحث عن مادة او درس..."className="w-40 border rounded p-2"/>
                    <a href="notifications.html">🔔</a>
                    <a href="personal-profile.html">👤</a>

                </div>

            </div>

            {/* الجزء السفلي */}
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-1 mt-2 text-xs text-center">

                <a href="Home.html" className="p-1 hover:bg-gray-600">
                    الرئيسية
                </a>

                <a href="subjects.html" className="p-1 hover:bg-gray-600">
                    موادي
                </a>

                <a href="madarik-aniqadh.html" className="p-1 hover:bg-gray-600">
                    مَدارك إنقاذ
                </a>

                <a href="my-study-plan.html" className="p-1 hover:bg-gray-600">
                    خطتي الدراسية
                </a>

                <a href="saved-items.html" className="p-1 hover:bg-gray-600">
                    المحفوظات
                </a>

                <a href="level-analysis.html" className="p-1 hover:bg-gray-600">
                    تحليل المستوى
                </a>

                <a href="focus-mode.html" className="p-1 hover:bg-gray-600">
                    وضع التركيز
                </a>

                <a href="curriculum-search.html" className="p-1 hover:bg-gray-600">
                    البحث في المنهاج
                </a>

                <a href="challenges.html" className="p-1 hover:bg-gray-600">
                    التحديات
                </a>

                <a href="madarik-lab.html" className="p-1 hover:bg-gray-600">
                    مختبر مَدارِك
                </a>

                <a href="notifications.html" className="p-1 hover:bg-gray-600">
                    الإشعارات
                </a>

                <a href="smart-assistant.html" className="p-1 hover:bg-gray-600">
                    المساعد الذكي
                </a>

                <a href="sponsorships.html" className="p-1 hover:bg-gray-600">
                    الرعايات
                </a>

                <a href="development-roadmap.html" className="p-1 hover:bg-gray-600">
                    خارطة التطوير
                </a>

                <a href="admin-dashboard.html" className="p-1 hover:bg-gray-600">
                    لوحة الإدارة
                </a>

                <a href="personal-profile.html" className="p-1 hover:bg-gray-600">
                    الملف الشخصي
                </a>

                <a href="scholarships.html" className="p-1 hover:bg-gray-600">
                    المنح الدراسية
                </a>

            </div>

        </header>
    );
}

const root = createRoot(document.getElementById("header"));

root.render(<Header />);
