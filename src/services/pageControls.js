const settingsKey = "m-page-controls-v1";

const defaults = {
  scholarshipFilters: true,
  roadmapVoting: true,
  roadmapSuggestions: true,
  scholarshipAnnouncement: "",
  pinnedProposal: "",
};

export function readPageControls() {
  try {
    const saved = JSON.parse(localStorage.getItem(settingsKey) || "{}");
    return {
      scholarshipFilters: saved?.scholarshipFilters !== false,
      roadmapVoting: saved?.roadmapVoting !== false,
      roadmapSuggestions: saved?.roadmapSuggestions !== false,
      scholarshipAnnouncement: typeof saved?.scholarshipAnnouncement === "string" ? saved.scholarshipAnnouncement : "",
      pinnedProposal: typeof saved?.pinnedProposal === "string" ? saved.pinnedProposal : "",
    };
  } catch {
    return { ...defaults };
  }
}

export function savePageControls(settings) {
  try {
    localStorage.setItem(settingsKey, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
}
