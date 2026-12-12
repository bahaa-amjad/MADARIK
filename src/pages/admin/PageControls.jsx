import { useState } from "react";
import useMockData from "../../hooks/useMockData.js";
import { Link } from "react-router";
import { readPageControls, savePageControls } from "../../services/pageControls.js";

const fieldClasses = "w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 text-[#1E293B] placeholder:text-[#52647A]";

function hasProposals(data) {
  return Array.isArray(data?.features);
}

function PageSwitch({ name, label, description, settings, onToggle }) {
  const enabled = settings[name];
  const switchColors = enabled
    ? "border-[#2459DB] bg-[#EAF1FF] text-[#2459DB]"
    : "border-[#D2DCEA] bg-[#F5F7FB] text-[#52647A]";
  const switchClasses = "shrink-0 rounded-lg border px-3 py-2 text-sm font-bold " + switchColors;

  return (
    <div className="flex items-center justify-between gap-3 border-t border-[#D2DCEA] py-3">
      <div className="min-w-0">
        <p id={name + "-label"} className="font-bold text-[#142847]">{label}</p>
        <p className="mt-1 text-sm text-[#52647A]">{description}</p>
      </div>
      <button type="button" role="switch" aria-checked={enabled} aria-labelledby={name + "-label"} onClick={() => onToggle(name)} className={switchClasses}>
        {enabled ? "مفعّل" : "موقوف"}
      </button>
    </div>
  );
}

export default function PageControls({ buttonClasses }) {
  const [settings, setSettings] = useState(readPageControls);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [announcement, setAnnouncement] = useState(settings.scholarshipAnnouncement);

  const { data: roadmap, error: proposalError } = useMockData(
    "roadmap.txt", hasProposals, "تعذّر تحميل المقترحات."
  );
  const proposalNames = roadmap ? roadmap.features.map((feature) => feature.name) : null;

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
    updateSetting("scholarshipAnnouncement", announcement.trim());
  }

  const enabledCount = [settings.scholarshipFilters, settings.roadmapVoting, settings.roadmapSuggestions].filter(Boolean).length;

  return (
    <section aria-labelledby="controls-title" className="mb-5 overflow-hidden rounded-2xl border border-[#D2DCEA] bg-white shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#D2DCEA] bg-[#EAF1FF] p-5">
        <div>
          <h2 id="controls-title">التحكم بالصفحات</h2>
          <p className="mt-1 text-sm text-[#52647A]">الإعدادات التجريبية تُحفظ في هذا المتصفح.</p>
        </div>
        <p className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#2459DB]">{enabledCount} من 3 مفعّلة</p>
      </div>
      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
        <section className="rounded-xl border border-[#D2DCEA] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3>المنح الدراسية</h3>
            <Link to="/react/scholarships" className="text-sm font-medium text-[#2459DB] underline">فتح الصفحة</Link>
          </div>
          <PageSwitch name="scholarshipFilters" label="خيارات البحث الإضافية" description="إظهار لوحة الفلاتر بجانب قائمة التخصصات." settings={settings} onToggle={toggleSetting} />
          <form onSubmit={saveAnnouncement} className="grid gap-2 border-t border-[#D2DCEA] pt-3">
            <label htmlFor="scholarship-announcement" className="font-bold">إعلان فوق المنح</label>
            <textarea id="scholarship-announcement" className={fieldClasses} rows={3} maxLength={240} value={announcement} onChange={(event) => setAnnouncement(event.target.value)} placeholder="اكتب نص الإعلان" />
            <p className="text-sm text-[#52647A]">لحذف الإعلان، امسح النص واضغط حفظ.</p>
            <button type="submit" className={buttonClasses + " justify-self-start"}>حفظ الإعلان</button>
          </form>
        </section>
        <section className="rounded-xl border border-[#D2DCEA] p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3>خارطة التطوير</h3>
            <Link to="/react/development-roadmap" className="text-sm font-medium text-[#2459DB] underline">فتح الصفحة</Link>
          </div>
          <PageSwitch name="roadmapVoting" label="التصويت على المقترحات" description="إظهار زر التصويت في بطاقات الميزات." settings={settings} onToggle={toggleSetting} />
          <PageSwitch name="roadmapSuggestions" label="استقبال مقترحات جديدة" description="إظهار نموذج إضافة ميزة جديدة." settings={settings} onToggle={toggleSetting} />
          <div className="grid gap-2 border-t border-[#D2DCEA] pt-3">
            <label htmlFor="pinned-proposal" className="font-bold">تثبيت مقترح</label>
            <select id="pinned-proposal" className={fieldClasses} value={proposalNames?.includes(settings.pinnedProposal) ? settings.pinnedProposal : ""} onChange={(event) => updateSetting("pinnedProposal", event.target.value)} disabled={proposalNames === null}>
              <option value="">بدون تثبيت</option>
              {proposalNames?.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
            <p className="text-sm text-[#52647A]">{proposalError || (proposalNames ? "اختَر مقترحًا من القائمة ليظهر أولًا." : "جاري تحميل المقترحات...")}</p>
          </div>
        </section>
      </div>
      <p role="status" className="px-5 pb-3 text-sm text-[#52647A]">{settingsMessage}</p>
    </section>
  );
}
