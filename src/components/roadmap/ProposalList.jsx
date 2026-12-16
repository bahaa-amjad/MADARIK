import { infoButtonClasses, panelClasses, smallPrimaryButtonClasses } from "../../styles/tailwindClasses.js";
import showComingSoon from "../../pages/showComingSoon.js";

export default function ProposalList({ features, pinnedProposal, roadmapVoting, canEdit, error, vote }) {
  const proposals = features.map((feature, index) => ({ feature, index }));
  const pinned = proposals.find(({ feature }) => feature.name === pinnedProposal);
  const otherProposals = proposals.filter((proposal) => proposal !== pinned);
  const orderedProposals = pinned ? [pinned, ...otherProposals] : proposals;

  return (
    <section className={panelClasses + " min-w-0 lg:col-span-2"}>
      <h2 className="mb-3 text-lg font-bold text-navy">الميزات المقترحة</h2>
      <p className="mb-3 text-sm text-muted">{roadmapVoting ? "اختَر الفكرة اللي بتفيدك وصوّت إلها." : "التصويت على المقترحات متوقف حاليًا."}</p>
      {!canEdit && (
        <p role={error ? "alert" : "status"} className="mb-3 text-sm text-muted">{error || "جاري تحميل المقترحات..."}</p>
      )}
      <div id="features" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {orderedProposals.map(({ feature, index }) => (
          <article key={index} className="flex flex-col gap-3 rounded-lg border border-line p-3">
            <div>
              {index === pinned?.index && <span className="mb-1 inline-block rounded-md bg-primary-soft px-2 py-1 text-xs font-bold text-primary">مثبّت</span>}
              <h3 className="break-words font-bold text-navy">{feature.name}</h3>
              {feature.description && <p className="mt-1 text-sm text-muted">{feature.description}</p>}
              <p className="mt-2 text-sm font-medium text-primary">عدد الأصوات: {feature.votes}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-2">
              {roadmapVoting && (
                <button type="button" onClick={() => vote(index)} className={smallPrimaryButtonClasses}>صوّت لهذه الميزة</button>
              )}
              <button type="button" onClick={showComingSoon} className={infoButtonClasses}>عرض التفاصيل</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
