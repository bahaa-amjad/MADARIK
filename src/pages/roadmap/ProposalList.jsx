import { infoButtonClasses, panelClasses } from "../../styles/tailwindClasses.js";
import showComingSoon from "../showComingSoon.js";

export default function ProposalList({ features, pinnedProposal, roadmapVoting, canEdit, error, vote, buttonClasses }) {
  const pinnedIndex = features.findIndex((feature) => feature.name === pinnedProposal);
  const orderedFeatures = features.map((feature, index) => ({ feature, index }));
  if (pinnedIndex > 0) {
    const [pinned] = orderedFeatures.splice(pinnedIndex, 1);
    orderedFeatures.unshift(pinned);
  }

  return (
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
  );
}
