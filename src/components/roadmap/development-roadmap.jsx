import { useState } from "react";
import useMockData from "../../hooks/useMockData.js";
import { readPageControls } from "../../services/pageControls.js";
import RoadmapStats from "./RoadmapStats.jsx";
import ProposalList from "./ProposalList.jsx";
import ProposalForm from "./ProposalForm.jsx";
import DevelopmentStages from "./DevelopmentStages.jsx";

function isRoadmapData(data) {
  return Array.isArray(data?.features)
    && Number.isFinite(data.released)
    && Number.isFinite(data.inDevelopment);
}

export default function DevelopmentRoadmap() {
  const { roadmapVoting, roadmapSuggestions, pinnedProposal } = readPageControls();
  const [editedFeatures, setEditedFeatures] = useState(null);
  const { data: initialData, error } = useMockData(
    "roadmap.txt", isRoadmapData, "تعذّر تحميل المقترحات."
  );

  const features = editedFeatures ?? initialData?.features ?? [];
  const canEdit = initialData !== null;

  function vote(index) {
    const updatedFeatures = [...features];
    const feature = updatedFeatures[index];
    updatedFeatures[index] = { ...feature, votes: feature.votes + 1 };
    setEditedFeatures(updatedFeatures);
  }

  function addFeature(name) {
    setEditedFeatures([...features, { name, votes: 0 }]);
  }

  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <p className="text-sm font-bold text-primary">شاركنا أفكارك</p>
        <h1 className="mt-1">خارطة تطوير مَدارك</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{roadmapVoting ? "استعرض المقترحات وصوّت للميزات التي تدعم رحلتك التعليمية." : "استعرض المقترحات والميزات التي تدعم رحلتك التعليمية."}</p>
      </header>

      <RoadmapStats initialData={initialData} features={features} />

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <ProposalList features={features} pinnedProposal={pinnedProposal} roadmapVoting={roadmapVoting} canEdit={canEdit} error={error} vote={vote} />

        <div className="grid gap-4">
          {roadmapSuggestions && <ProposalForm addFeature={addFeature} canEdit={canEdit} />}
          <DevelopmentStages />
        </div>
      </div>
    </main>
  );
}
