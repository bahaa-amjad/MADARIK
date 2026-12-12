import { useState } from "react";
import useMockData from "../../hooks/useMockData.js";
import useToggle from "../../hooks/useToggle.js";
import { panelClasses } from "../../styles/tailwindClasses.js";

const weenUrl = "https://ween.ps/search?universityId=338a3b90-6827-42e7-9073-7c2b8036012b";
const favoriteStorageKey = "madarik-najah-favorite-programs";

export default function UniversityPrograms({ buttonClasses, linkClasses }) {
  const { isOpen: showPrograms, toggle: togglePrograms } = useToggle();
  const [search, setSearch] = useState("");
  const { data: programData, error: programError } = useMockData(
    "scholarship-programs.txt", Array.isArray, "تعذّر تحميل التخصصات."
  );
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(favoriteStorageKey) ?? "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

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

  return (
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
                  <button type="button" aria-label={"المفضلة: " + program.name} aria-pressed={isFavorite} title={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"} onClick={() => toggleFavorite(program.id)} className="shrink-0 rounded-lg border border-[#D2DCEA] bg-white px-2 text-xl text-[#2459DB] hover:bg-[#E8EDF6]">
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
  );
}
