import { useEffect, useState } from "react";
import { readPageControls } from "../services/pageControls.js";
import useToggle from "../hooks/useToggle.js";

const weenUrl = "https://ween.ps/search?universityId=338a3b90-6827-42e7-9073-7c2b8036012b";
const scholarshipsUrl = "https://www.najah.edu/ar/about/nnu-offices/finance-department/scholarships-and-grants/";

const scholarships = [
  { name: "منحة أبناء العاملين في الجامعة", description: "تغطي جزءًا من رسوم الساعات أو كاملها حسب المعدل والتخصص وشروط الجامعة.", section: 534134 },
  { name: "منحة أبناء العاملين في وزارة التعليم العالي", description: "منحة لعدد محدود من طلبة البكالوريوس، وفق ترشيح الوزارة وشروطها.", section: 534136 },
  { name: "منحة أوائل الثانوية العامة", description: "تغطية رسوم الساعات لأصحاب أعلى معدلات الثانوية بحسب الكلية، وفق شروط الجامعة والوزارة.", section: 534138 },
  { name: "منحة أساليب تدريس اللغة الإنجليزية", description: "دعم للطلبة المتفوقين الملتحقين بالتخصص، بحسب معدل الثانوية والمعدل الجامعي.", section: 534140 },
  { name: "منحة التخصصات المختلفة", description: "خصومات لتخصصات تختارها الجامعة سنويًا. التخصصات والنسب بتتغيّر حسب إعلان كل سنة.", section: 534144 },
  { name: "منح الدراسات العليا", description: "خصومات لطلبة الماجستير المؤهلين ضمن اتفاقيات الجامعة مع جهات عملهم.", section: 534146 },
];

const filterFieldClasses = "w-full rounded-lg border border-[#D2DCEA] bg-[#F5F7FB] px-3 py-2 text-[#52647A]";
const favoriteStorageKey = "madarik-najah-favorite-programs";
const panelClasses = "rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm";
const buttonClasses = "inline-block rounded-lg bg-[#2459DB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D46AD]";
const linkClasses = "text-sm font-medium text-[#2459DB] underline hover:text-[#1D46AD]";

export default function Scholarships() {
  const { scholarshipFilters, scholarshipAnnouncement } = readPageControls();
  const { isOpen: showTerms, toggle: toggleTerms } = useToggle();
  const { isOpen: showPrograms, toggle: togglePrograms } = useToggle();
  const { isOpen: showFilters, toggle: toggleFilters } = useToggle(true);
  const [search, setSearch] = useState("");
  const [programData, setProgramData] = useState(null);
  const [programError, setProgramError] = useState("");
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(favoriteStorageKey) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    let active = true;
    fetch(import.meta.env.BASE_URL + "mock/scholarship-programs.txt")
      .then((response) => {
        if (!response.ok) throw new Error("تعذّر تحميل التخصصات.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("تعذّر تحميل التخصصات.");
        if (active) setProgramData(data);
      })
      .catch(() => {
        if (active) setProgramError("تعذّر تحميل التخصصات.");
      });

    return () => {
      active = false;
    };
  }, []);

  const programs = programData ?? [];
  const loadingPrograms = programData === null && !programError;
  const matchingPrograms = programs.filter((program) => program.name.includes(search.trim()));
  const visiblePrograms = [
    ...matchingPrograms.filter((program) => favoriteIds.includes(program.id)),
    ...matchingPrograms.filter((program) => !favoriteIds.includes(program.id)),
  ];

  function toggleFavorite(id) {
    const nextFavorites = favoriteIds.includes(id)
      ? favoriteIds.filter((favoriteId) => favoriteId !== id)
      : [...favoriteIds, id];
    setFavoriteIds(nextFavorites);
    try {
      window.localStorage.setItem(favoriteStorageKey, JSON.stringify(nextFavorites));
    } catch {
      
    }
  }

  function showFilterAlert() {
    window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً");
  }

  function showComingSoon() {
    window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً 😂");
  }

  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <h1 className="text-3xl font-extrabold text-[#142847]">المنح الدراسية</h1>
        <p className="mt-2 text-base leading-relaxed text-[#52647A]">استكشف المنح الدراسية، وشروطها، والجامعات والتخصصات المتاحة.</p>
      </header>
      {scholarshipAnnouncement && (
        <section aria-label="إعلان المنح" className="mb-5 rounded-xl border border-[#D2DCEA] bg-[#EAF1FF] p-4">
          <h2 className="font-bold text-[#142847]">إعلان المنح</h2>
          <p className="mt-1 whitespace-pre-wrap break-words text-[#142847]">{scholarshipAnnouncement}</p>
        </section>
      )}

      <section aria-labelledby="najah-title" className="mb-5 rounded-xl bg-[#142847] p-5 text-white shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-[#EAF1FF]">جامعة — نابلس، فلسطين</p>
            <h2 id="najah-title" className="mt-1 text-2xl font-bold sm:text-3xl">جامعة النجاح الوطنية</h2>
            <p className="mt-2 text-[#EAF1FF]">تعرّف على منح الجامعة واستكشف التخصصات اللي بتناسبك.</p>
          </div>
          <button id="toggle-terms" type="button" aria-expanded={showTerms} aria-controls="terms" onClick={toggleTerms} className={buttonClasses}>
            {showTerms ? "إخفاء شروط المنحة" : "عرض شروط المنحة"}
          </button>
        </div>

        <h2 className="mt-5 text-lg font-bold">منحة التفوق الدراسي</h2>
        <p className="mt-1 text-sm text-[#EAF1FF]">خصم 33% أو 50% من رسوم الساعات المسجّلة، حسب المعدل التراكمي وشروط الجامعة.</p>

        <div id="terms" hidden={!showTerms} className="mt-4 rounded-lg bg-[#EAF1FF] p-4 text-[#1E293B]">
          <h3 className="mb-2 font-bold text-[#142847]">شروط منحة التفوق</h3>
          <ul className="mb-3 list-disc space-y-1 ps-5 text-sm">
            <li>خصم 50% لمعدل 90% أو 3.65 فأعلى.</li>
            <li>خصم 33% لمعدل بين 85% و89.9% أو بين 3.50 و3.64.</li>
            <li>الانتظام في برنامج دبلوم أو بكالوريوس، واستيفاء شرط المعدل لفصلين منتظمين على الأقل دون الصيفي، مع اجتياز 24 ساعة معتمدة على الأقل.</li>
            <li>للطلاب المحوّلين شروط إضافية موضّحة على موقع الجامعة.</li>
          </ul>
          <a href={scholarshipsUrl + "#heading--534132"} target="_blank" rel="noopener noreferrer" className={linkClasses}>شروط المنحة على موقع الجامعة</a>
        </div>
      </section>

      <section aria-labelledby="scholarship-list-title" className="mb-6">
        <h2 id="scholarship-list-title" className="mb-1 text-xl font-bold text-[#142847]">منح جامعة النجاح</h2>
        <p className="mb-3 text-sm text-[#52647A]">راجع الإعلان الرسمي للتأكد من الشروط ومواعيد التقديم.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scholarships.map((scholarship) => (
            <article key={scholarship.name} className={panelClasses}>
              <h3 className="font-bold text-[#142847]">
                <a href={scholarshipsUrl + "#heading--" + scholarship.section} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#2459DB]">
                  {scholarship.name}
                </a>
              </h3>
              <p className="mt-2 text-sm text-[#52647A]">{scholarship.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a href={scholarshipsUrl} target="_blank" rel="noopener noreferrer" className={linkClasses}>المصدر الرسمي لمنح جامعة النجاح</a>
          <button type="button" onClick={showComingSoon} className="rounded-lg bg-[#EAF1FF] px-3 py-2 text-sm font-medium text-[#2459DB] hover:text-[#1D46AD]">
            التقديم عبر مدارك
          </button>
        </div>
      </section>

      <div className={"grid grid-cols-1 items-start gap-4" + (scholarshipFilters ? " lg:grid-cols-4" : "")}>
        <section aria-labelledby="programs-title" className={panelClasses + " min-w-0 lg:col-span-3"}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="programs-title" className="text-xl font-bold text-[#142847]">التخصصات الجامعية</h2>
              <p className="mt-1 text-sm text-[#52647A]">{programData ? programs.length + " برنامجًا في دليل وين" : "دليل وين لتخصصات الجامعة"}</p>
            </div>
            <button type="button" aria-expanded={showPrograms} aria-controls="program-list" onClick={togglePrograms} className={buttonClasses}>
              {showPrograms ? "إخفاء التخصصات" : "عرض التخصصات"}
            </button>
          </div>

          <div id="program-list" hidden={!showPrograms} className="mt-4 border-t border-[#D2DCEA] pt-4">
            <label htmlFor="program-search" className="mb-1 block text-sm font-medium">ابحث باسم التخصص</label>
            <input id="program-search" type="search" className="w-full rounded-lg border border-[#D2DCEA] px-3 py-2 sm:max-w-md" value={search} onChange={(e) => setSearch(e.target.value)} />
            {programData ? (
              <p className="my-3 text-sm text-[#52647A]" role="status">النتائج: {visiblePrograms.length} من {programs.length} · المفضلة: {favoriteIds.length}</p>
            ) : (
              <p className="my-3 text-sm text-[#52647A]" role={programError ? "alert" : "status"}>
                {loadingPrograms ? "جاري تحميل التخصصات..." : programError}
              </p>
            )}

            {programData && visiblePrograms.length === 0 && <p className="mb-3 text-sm text-[#52647A]">ما في تخصصات مطابقة للبحث.</p>}

            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visiblePrograms.map((program) => {
                const isFavorite = favoriteIds.includes(program.id);

                return (
                  <li key={program.id} className="rounded-lg bg-[#EAF1FF] p-3">
                    <div className="flex items-start justify-between gap-2">
                      <a href={"https://ween.ps/universities/anu/" + encodeURIComponent(program.slug)} target="_blank" rel="noopener noreferrer" className="font-medium text-[#2459DB] underline hover:text-[#1D46AD]">
                        {program.name}
                      </a>
                      <button
                        type="button"
                        aria-label={"المفضلة: " + program.name}
                        aria-pressed={isFavorite}
                        title={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
                        onClick={() => toggleFavorite(program.id)}
                        className="shrink-0 rounded-lg border border-[#D2DCEA] bg-white px-2 text-xl text-[#2459DB] hover:bg-[#E8EDF6]"
                      >
                        <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
                      </button>
                    </div>
                    <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#52647A]">
                      <div>
                        <dt className="sr-only">الدرجة العلمية</dt>
                        <dd>{program.degree}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt>المدة:</dt>
                        <dd>{program.duration}</dd>
                      </div>
                    </dl>
                  </li>
                );
              })}
            </ul>
            <a href={weenUrl} target="_blank" rel="noopener noreferrer" className={linkClasses + " mt-4 inline-block"}>عرض التخصصا�� على دليل وين</a>
          </div>
        </section>

        {scholarshipFilters && (
          <aside aria-labelledby="filter-title" className={panelClasses}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="filter-title" className="text-lg font-bold text-[#142847]">خيارات البحث</h2>
              <button
                type="button"
                aria-expanded={showFilters}
                aria-controls="filter-options"
                onClick={toggleFilters}
                className={buttonClasses}
              >
                {showFilters ? "إخفاء خيارات البحث" : "عرض خيارات البحث"}
              </button>
            </div>

            <div id="filter-options" hidden={!showFilters}>
              <p id="filter-description" className="mb-3 mt-1 text-sm text-[#52647A]">الفلاتر قيد الإعداد.</p>

              <fieldset aria-describedby="filter-description" className="grid gap-3 text-sm text-[#52647A]">
                <legend className="sr-only">فلاتر التخصصات الجامعية</legend>
                <button type="button" onClick={showFilterAlert} className={filterFieldClasses}>مسح الخيارات</button>

                <label className="grid gap-1">
                  المعدل
                  <input type="number" placeholder="أدخل معدلك" value="" onChange={showFilterAlert} className={filterFieldClasses} />
                </label>

                {[
                  { label: "الفرع", placeholder: "اختر الفرع", options: ["الأدبي", "العلمي", "الصناعي"] },
                  { label: "المنطقة", placeholder: "اختر المنطقة", options: ["الضفة الغربية", "قطاع غزة"] },
                  { label: "المدينة", placeholder: "اختر المدينة", options: ["نابلس", "رام الله", "الخليل", "جنين", "غزة"] },
                  { label: "الجامعة", placeholder: "اختر الجامعة", options: ["جامعة النجاح الوطنية"] },
                  { label: "الدرجة العلمية", placeholder: "اختر الدرجة العلمية", options: ["دبلوم", "بكالوريوس", "ماجستير", "دكتوراه"] },
                ].map(({ label, placeholder, options }) => (
                  <label key={label} className="grid gap-1">
                    {label}
                    <select value="" onChange={showFilterAlert} className={filterFieldClasses}>
                      <option value="" disabled>{placeholder}</option>
                      {options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                ))}

                <label className="grid gap-1">
                  الرسوم الدراسية
                  <input type="range" min="0" max="10000" value="10000" onChange={showFilterAlert} className="w-full accent-[#2459DB]" />
                  <span>حتى 10,000 دينار</span>
                </label>

                <label className="grid gap-1">
                  التصنيف
                  <select value="" onChange={showFilterAlert} className={filterFieldClasses}>
                    <option value="" disabled>اختر التصنيف الرئيسي</option>
                    {["الصحة", "الهندسة", "العلوم", "التكنولوجيا", "العلوم الإنسانية"].map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-2 border-t border-[#D2DCEA] pt-3">
                  <p className="font-medium">خيارات إضافية</p>
                  {["برامج جديدة", "برامج مميزة", "للإناث فقط"].map((label) => (
                    <label key={label} className="flex items-center gap-2">
                      <input type="checkbox" checked={false} onChange={showFilterAlert} />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </aside>
        )}
      </div>

      <a href={import.meta.env.BASE_URL + "Home.html"} className={linkClasses + " mt-5 inline-block"}>العودة إلى الصفحة الرئيسية</a>
    </main>
  );
}
