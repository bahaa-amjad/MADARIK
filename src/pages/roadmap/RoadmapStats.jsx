import { panelClasses } from "../../styles/tailwindClasses.js";

export default function RoadmapStats({ initialData, features, canEdit }) {
  const totalVotes = features.reduce((total, feature) => total + feature.votes, 0);

  return (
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
  );
}
