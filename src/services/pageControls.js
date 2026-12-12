const settingsKey = "m-page-controls-v1";

const defaults = {
  scholarshipFilters: true,
  roadmapVoting: true,
  roadmapSuggestions: true,
};

export function readPageControls() {
  try {
    const saved = JSON.parse(localStorage.getItem(settingsKey) || "{}");
    return {
      scholarshipFilters: saved?.scholarshipFilters !== false,
      roadmapVoting: saved?.roadmapVoting !== false,
      roadmapSuggestions: saved?.roadmapSuggestions !== false,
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
