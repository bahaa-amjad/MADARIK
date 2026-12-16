import { useState } from "react";
import useMockData from "../../hooks/useMockData.js";
import { Link } from "react-router";
import { primaryButtonClasses } from "../../styles/tailwindClasses.js";
import { readPageControls, savePageControls } from "../../services/pageControls.js";

const fieldClasses = "w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-muted";

function hasProposals(data) {
  return Array.isArray(data?.features);
}

function PageSwitch({ name, label, description, enabled, onToggle }) {
  const switchColors = enabled
    ? "border-primary bg-primary-soft text-primary"
    : "border-line bg-field text-muted";
  const switchClasses = "shrink-0 rounded-lg border px-3 py-2 text-sm font-bold " + switchColors;

  return (
    <div className="flex items-center justify-between gap-3 border-t border-line py-3">
      <div className="min-w-0">
        <p id={name + "-label"} className="font-bold text-navy">{label}</p>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <button type="button" role="switch" aria-checked={enabled} aria-labelledby={name + "-label"} onClick={() => onToggle(name)} className={switchClasses}>{enabled ? "مفعّل" : "موقوف"}</button>
    </div>
  );
}

export default function PageControls() {
  const [settings, setSettings] = useState(readPageControls);
  const [settingsMessage, setSettingsMessage] = useState("");
  const { data: roadmap, error: proposalError } = useMockData(
    "roadmap.txt", hasProposals, "تعذّر تحميل المقترحات."
  );
  const proposalNames = roadmap ? roadmap.features.map((feature) => feature.name) : [];
  const pinnedProposal = proposalNames.includes(settings.pinnedProposal) ? settings.pinnedProposal : "";

  function updateSetting(name, value) {
    const updated = { ...settings, [name]: value };
    if (savePageControls(updated)) {
      setSettings(updated);
      setSettingsMessage("تم حفظ إعدادات الصفحة.");
    } else {
      setSettingsMessage("تعذّر حفظ الإعدادات في هذا المتصفح.");
    }
  }

  function toggleSetting(name) {
    updateSetting(name, !settings[name]);
  }

  function saveAnnouncement(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateSetting("scholarshipAnnouncement", form.get("announcement").trim());
  }

  const enabledCount = [settings.scholarshipFilters, settings.roadmapVoting, settings.roadmapSuggestions].filter(Boolean).length;

  return (
    <section aria-labelledby="controls-title" className="mb-5 overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-primary-soft p-5">
        <div>
          <h2 id="controls-title">التحكم بالصفحات</h2>
          <p className="mt-1 text-sm text-muted">الإعدادات التجريبية تُحفظ في هذا المتصفح.</p>
        </div>
        <p className="rounded-full bg-white px-3 py-1 text-sm font-bold text-primary">{enabledCount} من 3 مفعّلة</p>
      </div>
      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
        <section className="rounded-xl border border-line p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3>المنح الدراسية</h3>
            <Link to="/react/scholarships" className="text-sm font-medium text-primary underline">فتح الصفحة</Link>
          </div>
          <PageSwitch name="scholarshipFilters" label="خيارات البحث الإضافية" description="إظهار لوحة الفلاتر بجانب قائمة التخصصات." enabled={settings.scholarshipFilters} onToggle={toggleSetting} />
          <form onSubmit={saveAnnouncement} className="grid gap-2 border-t border-line pt-3">
            <label htmlFor="scholarship-announcement" className="font-bold">إعلان فوق المنح</label>
            <textarea id="scholarship-announcement" className={fieldClasses} rows={3} maxLength={240} name="announcement" defaultValue={settings.scholarshipAnnouncement} placeholder="اكتب نص الإعلان" />
            <p className="text-sm text-muted">لحذف الإعلان، امسح النص واضغط حفظ.</p>
            <button type="submit" className={primaryButtonClasses + " justify-self-start px-3"}>حفظ الإعلان</button>
          </form>
        </section>
        <section className="rounded-xl border border-line p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3>خارطة التطوير</h3>
            <Link to="/react/development-roadmap" className="text-sm font-medium text-primary underline">فتح الصفحة</Link>
          </div>
          <PageSwitch name="roadmapVoting" label="التصويت على المقترحات" description="إظهار زر التصويت في بطاقات الميزات." enabled={settings.roadmapVoting} onToggle={toggleSetting} />
          <PageSwitch name="roadmapSuggestions" label="استقبال مقترحات جديدة" description="إظهار نموذج إضافة ميزة جديدة." enabled={settings.roadmapSuggestions} onToggle={toggleSetting} />
          <div className="grid gap-2 border-t border-line pt-3">
            <label htmlFor="pinned-proposal" className="font-bold">تثبيت مقترح</label>
            <select id="pinned-proposal" className={fieldClasses} value={pinnedProposal} onChange={(event) => updateSetting("pinnedProposal", event.target.value)} disabled={!roadmap}><option value="">بدون تثبيت</option>{proposalNames.map((name) => <option key={name} value={name}>{name}</option>)}</select>
            <p className="text-sm text-muted">{proposalError || (roadmap ? "اختَر مقترحًا من القائمة ليظهر أولًا." : "جاري تحميل المقترحات...")}</p>
          </div>
        </section>
      </div>
      <p role="status" className="px-5 pb-3 text-sm text-muted">{settingsMessage}</p>
    </section>
  );
}
