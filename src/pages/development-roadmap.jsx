import { useEffect, useState } from "react";
import { readPageControls } from "../services/pageControls.js";

const panelClasses = "rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm";
const buttonClasses = "rounded-lg bg-[#2459DB] px-3 py-2 text-sm font-medium text-white hover:bg-[#1D46AD]";
const infoButtonClasses = "rounded-lg bg-[#EAF1FF] px-3 py-2 text-sm font-medium text-[#2459DB] hover:text-[#1D46AD]";

export default function DevelopmentRoadmap() {
  const { roadmapVoting, roadmapSuggestions, pinnedProposal } = readPageControls();
  const [featureName, setFeatureName] = useState("");
  const [features, setFeatures] = useState([]);
  const [initialData, setInitialData] = useState(null);
  const [error, setError] = useState("");
  const canEdit = initialData !== null;

  useEffect(() => {
    let active = true;

    fetch(import.meta.env.BASE_URL + "mock/roadmap.txt")
      .then((response) => {
        if (!response.ok) throw new Error("تعذّر تحميل المقترحات.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data?.features) || !Number.isFinite(data.released) || !Number.isFinite(data.inDevelopment)) {
          throw new Error("تعذّر تحميل المقترحات.");
        }
        if (active) {
          setFeatures(data.features);
          setInitialData(data);
        }
      })
      .catch(() => {
        if (active) setError("تعذّر تحميل المقترحات.");
      });

    return () => {
      active = false;
    };
  }, []);

  const totalVotes = features.reduce((total, feature) => total + feature.votes, 0);

  const pinnedIndex = features.findIndex((feature) => feature.name === pinnedProposal);
  const orderedFeatures = features.map((feature, index) => ({ feature, index }));
  if (pinnedIndex > 0) {
    const [pinned] = orderedFeatures.splice(pinnedIndex, 1);
    orderedFeatures.unshift(pinned);
  }

  function vote(index) {
    const updatedFeatures = [...features];
    const feature = features[index];
    updatedFeatures[index] = { ...feature, votes: feature.votes + 1 };
    setFeatures(updatedFeatures);
  }

  function addFeature(e) {
    e.preventDefault();
    const name = featureName.trim();
    if (!roadmapSuggestions || !canEdit || name === "") {
      return;
    }
    setFeatures([...features, { name, votes: 0 }]);
    setFeatureName("");
  }

  function showComingSoon() {
    window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً 😂");
  }

  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <p className="text-sm font-bold text-[#2459DB]">شاركنا أفكارك</p>
        <h1 className="mt-1">خارطة تطوير مَدارك</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#52647A]">{roadmapVoting ? "استعرض المقترحات وصوّت للميزات التي تدعم رحلتك التعليمية." : "استعرض المقترحات والميزات التي تدعم رحلتك التعليمية."}</p>
      </header>

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "ميزات أُطلقت", count: initialData?.released, id: "released-count" },
          { label: "قيد التطوير", count: initialData?.inDevelopment, id: "development-count" },
          { label: "المقترحات", count: features.length, id: "proposal-count" },
          { label: "إجمالي الأصوات", count: totalVotes, id: "vote-count" },
        ].map(({ label, count, id }) => (
          <div key={id} className={panelClasses}>
            <p className="text-sm text-[#52647A]">{label}</p>
            <p id={id} className="mt-1 text-2xl font-bold text-[#142847]">{canEdit ? count : "—"}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <section className={panelClasses + " min-w-0 lg:col-span-2"}>
          <h2 className="mb-3 text-lg font-bold text-[#142847]">الميزات المقترحة</h2>
          <p className="mb-3 text-sm text-[#52647A]">{roadmapVoting ? "اختَر الفكرة اللي بتفيدك وصوّت إلها." : "التصويت على المقترحات متوقف حاليًا."}</p>
          {!canEdit && (
            <p role={error ? "alert" : "status"} className="mb-3 text-sm text-[#52647A]">
              {error || "جاري تحميل المقترحات..."}
            </p>
          )}
          <div id="features" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {orderedFeatures.map(({ feature, index }) => (
              <article key={index} className="flex flex-col gap-3 rounded-lg border border-[#D2DCEA] p-3">
                <div>
                  {index === pinnedIndex && <span className="mb-1 inline-block rounded-md bg-[#EAF1FF] px-2 py-1 text-xs font-bold text-[#2459DB]">مثبّت</span>}
                  <h3 className="break-words font-bold text-[#142847]">{feature.name}</h3>
                  {feature.description && <p className="mt-1 text-sm text-[#52647A]">{feature.description}</p>}
                  <p className="mt-2 text-sm font-medium text-[#2459DB]">عدد الأصوات: {feature.votes}</p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  {roadmapVoting && (
                    <button type="button" onClick={() => vote(index)} className={buttonClasses}>
                      صوّت لهذه الميزة
                    </button>
                  )}
                  <button type="button" onClick={showComingSoon} className={infoButtonClasses}>
                    عرض التفاصيل
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="grid gap-4">
          {roadmapSuggestions && (
            <form onSubmit={addFeature} className={panelClasses}>
              <h2 className="mb-3 text-lg font-bold text-[#142847]">اقترح ميزة جديدة</h2>
              <label htmlFor="feature-name" className="mb-1 block text-sm">اسم الميزة</label>
              <input
                className="mb-3 w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 placeholder:text-[#52647A]"
                id="feature-name"
                placeholder="مثال: تذكير قبل الامتحان"
                value={featureName}
                onChange={(e) => setFeatureName(e.target.value)}
                required
              />
              <button type="submit" disabled={!canEdit} className={buttonClasses + " w-full disabled:opacity-50"}>إضافة الميزة</button>
            </form>
          )}

          <section className={panelClasses}>
            <h2 className="mb-3 text-lg font-bold text-[#142847]">حالات التطوير</h2>
            <ul className="mb-3 grid grid-cols-2 gap-2 text-sm">
              <li>مقترحة <span className="block text-[#52647A]">وصلت كفكرة جديدة</span></li>
              <li className="text-[#2459DB]">قيد التصويت <span className="block text-[#52647A]">الطلاب بصوّتوا عليها</span></li>
              <li className="text-[#92400E]">قيد التطوير <span className="block text-[#52647A]">التيم عم يشتغل عليها</span></li>
              <li className="text-[#166534]">تم الإطلاق <span className="block text-[#52647A]">صارت متاحة بالموقع</span></li>
            </ul>
            <button type="button" onClick={showComingSoon} className={infoButtonClasses}>
              شرح مراحل التطوير
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
