import { useState } from "react";
import useMockData from "../../hooks/useMockData.js";
import useToggle from "../../hooks/useToggle.js";
import { panelClasses, scholarshipButtonClasses, textLinkClasses } from "../../styles/tailwindClasses.js";

const weenUrl = "https://ween.ps/search?universityId=338a3b90-6827-42e7-9073-7c2b8036012b";
const favoriteStorageKey = "madarik-najah-favorite-programs";

export default function UniversityPrograms() {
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
  const query = search.trim();
  const matches = programs.filter((program) => program.name.includes(query));
  const favorites = matches.filter((program) => favoriteIds.includes(program.id));
  const otherPrograms = matches.filter((program) => !favoriteIds.includes(program.id));
  const visiblePrograms = [...favorites, ...otherPrograms];

  function toggleFavorite(id) {
    const nextFavorites = favoriteIds.includes(id)
      ? favoriteIds.filter((favoriteId) => favoriteId !== id)
      : [...favoriteIds, id];
    setFavoriteIds(nextFavorites);
    try {
      window.localStorage.setItem(favoriteStorageKey, JSON.stringify(nextFavorites));
    } catch {}
  }

  return (
    <section aria-labelledby="programs-title" className={panelClasses + " min-w-0 lg:col-span-3"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="programs-title" className="text-xl font-bold text-navy">التخصصات الجامعية</h2>
          <p className="mt-1 text-sm text-muted">{programData ? programs.length + " برنامجًا في دليل وين" : "دليل وين لتخصصات الجامعة"}</p>
        </div>
        <button type="button" aria-expanded={showPrograms} aria-controls="program-list" onClick={togglePrograms} className={scholarshipButtonClasses}>{showPrograms ? "إخفاء التخصصات" : "عرض التخصصات"}</button>
      </div>

      <div id="program-list" hidden={!showPrograms} className="mt-4 border-t border-line pt-4">
        <label htmlFor="program-search" className="mb-1 block text-sm font-medium">ابحث باسم التخصص</label>
        <input id="program-search" type="search" className="w-full rounded-lg border border-line px-3 py-2 sm:max-w-md" value={search} onChange={(e) => setSearch(e.target.value)} />
        {programData ? (
          <p className="my-3 text-sm text-muted" role="status">النتائج: {visiblePrograms.length} من {programs.length} · المفضلة: {favoriteIds.length}</p>
        ) : (
          <p className="my-3 text-sm text-muted" role={programError ? "alert" : "status"}>{programError || "جاري تحميل التخصصات..."}</p>
        )}

        {programData && visiblePrograms.length === 0 && <p className="mb-3 text-sm text-muted">ما في تخصصات مطابقة للبحث.</p>}

        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visiblePrograms.map((program) => {
            const isFavorite = favoriteIds.includes(program.id);

            return (
              <li key={program.id} className="rounded-lg bg-primary-soft p-3">
                <div className="flex items-start justify-between gap-2">
                  <a href={"https://ween.ps/universities/anu/" + encodeURIComponent(program.slug)} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline hover:text-primary-hover">{program.name}</a>
                  <button type="button" aria-label={"المفضلة: " + program.name} aria-pressed={isFavorite} title={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"} onClick={() => toggleFavorite(program.id)} className="shrink-0 rounded-lg border border-line bg-white px-2 text-xl text-primary hover:bg-page"><span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span></button>
                </div>
                <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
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
        <a href={weenUrl} target="_blank" rel="noopener noreferrer" className={textLinkClasses + " mt-4 inline-block"}>عرض التخصصات على دليل وين</a>
      </div>
    </section>
  );
}
