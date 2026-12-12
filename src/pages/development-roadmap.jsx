import { useState } from "react";
import useMockData from "../hooks/useMockData.js";
import { readPageControls } from "../services/pageControls.js";
import { primaryButtonClasses } from "../styles/tailwindClasses.js";
import RoadmapStats from "../components/roadmap/RoadmapStats.jsx";
import ProposalList from "../components/roadmap/ProposalList.jsx";
import ProposalForm from "../components/roadmap/ProposalForm.jsx";
import DevelopmentStages from "../components/roadmap/DevelopmentStages.jsx";

const buttonClasses = primaryButtonClasses + " px-3 text-sm";

function isRoadmapData(data) {
  return Array.isArray(data?.features)
    && Number.isFinite(data.released)
    && Number.isFinite(data.inDevelopment);
}

export default function DevelopmentRoadmap() {
  const { roadmapVoting, roadmapSuggestions, pinnedProposal } = readPageControls();
  const [featureName, setFeatureName] = useState("");
  const [editedFeatures, setEditedFeatures] = useState(null);
  const { data: initialData, error } = useMockData(
    "roadmap.txt", isRoadmapData, "تعذّر تحميل المقترحات."
  );

  const features = editedFeatures ?? initialData?.features ?? [];
  const canEdit = initialData !== null;

  function vote(index) {
    const updatedFeatures = [...features];
    const feature = features[index];
    updatedFeatures[index] = { ...feature, votes: feature.votes + 1 };
    setEditedFeatures(updatedFeatures);
  }

  function addFeature(e) {
    e.preventDefault();
    const name = featureName.trim();
    if (!roadmapSuggestions || !canEdit || name === "") {
      return;
    }
    setEditedFeatures([...features, { name, votes: 0 }]);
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

      <RoadmapStats initialData={initialData} features={features} canEdit={canEdit} />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <ProposalList features={features} pinnedProposal={pinnedProposal} roadmapVoting={roadmapVoting} canEdit={canEdit} error={error} vote={vote} showComingSoon={showComingSoon} buttonClasses={buttonClasses} />

        <div className="grid gap-4">
          {roadmapSuggestions && <ProposalForm featureName={featureName} setFeatureName={setFeatureName} addFeature={addFeature} canEdit={canEdit} buttonClasses={buttonClasses} />}
          <DevelopmentStages showComingSoon={showComingSoon} />
        </div>
      </div>
    </main>
  );
}
