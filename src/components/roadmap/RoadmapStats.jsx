import { panelClasses } from "../../styles/tailwindClasses.js";

export default function RoadmapStats({ initialData, features }) {
  let totalVotes = 0;
  for (const feature of features) {
    totalVotes += feature.votes;
  }

  const stats = [
    { label: "ميزات أُطلقت", count: initialData?.released, id: "released-count" },
    { label: "قيد التطوير", count: initialData?.inDevelopment, id: "development-count" },
    { label: "المقترحات", count: features.length, id: "proposal-count" },
    { label: "إجمالي الأصوات", count: totalVotes, id: "vote-count" },
  ];

  return (
    <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map(({ label, count, id }) => (
        <div key={id} className={panelClasses}>
          <p className="text-sm text-muted">{label}</p>
          <p id={id} className="mt-1 text-2xl font-bold text-navy">{initialData ? count : "—"}</p>
        </div>
      ))}
    </div>
  );
}
