(() => {
  const host = document.getElementById("header");
  if (!host) return;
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
    ["/development-roadmap.html", "خارطة التطوير"],
    ["/admin-dashboard.html", "لوحة الإدارة"],
    ["/personal-profile.html", "الملف الشخصي"],
    ["/scholarships.html", "المنح الدراسية"],
  ];
  host.innerHTML = `<header class="fixed top-0 left-0 right-0 z-10 max-h-40 overflow-y-auto p-3 bg-[oklch(55.4%_0.046_257.417)] text-white">

            
            <div class="flex flex-wrap justify-between items-center gap-2">

                <div>
                    <span>مَدارِك / </span>
                    <span>لوحتي الدراسية</span>
                </div>

                <div class="flex items-center gap-4">

                    <div>
                        <input type="text"
                            placeholder="ابحث عن مادة أو درس"
                            aria-label="ابحث عن مادة أو درس"
                            class="w-40 border rounded p-2" />
                    </div>

                    <div>
                        
                        <a href="/notifications.html" aria-label="الإشعارات" class="block p-2 hover:bg-gray-600">
                            <i data-lucide="bell" class="w-4 h-4" aria-hidden="true"></i>
                        </a>
                    </div>

                    <div>
                        
                        <a href="/personal-profile.html" aria-label="الملف الشخصي" class="block p-2 hover:bg-gray-600">
                            <i data-lucide="user-round" class="w-4 h-4" aria-hidden="true"></i>
                        </a>
                    </div>

                </div>
            </div>
        <nav aria-label="صفحات مدارك" class="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-1 mt-2 text-xs"></nav>
    </header>`;
  const nav = host.querySelector("nav");
  for (const [path, label] of pages) {
    const link = document.createElement("a");
    link.href = path;
    link.textContent = label;
    link.className = "block p-1 text-center hover:bg-gray-600";
    nav.append(link);
  }
  function markCurrent() {
    for (const link of nav.children) {
      const current = link.pathname === location.pathname;
      link.classList.toggle("bg-gray-600", current);
      if (current) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }
  markCurrent();
  window.addEventListener("madarik:navigation", markCurrent);
  window.lucide?.createIcons({ root: host });
})();
