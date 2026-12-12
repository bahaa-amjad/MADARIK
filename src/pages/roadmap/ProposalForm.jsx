import { panelClasses } from "../../styles/tailwindClasses.js";

export default function ProposalForm({ featureName, setFeatureName, addFeature, canEdit, buttonClasses }) {
  return (
    <form onSubmit={addFeature} className={panelClasses}>
      <h2 className="mb-3 text-lg font-bold text-[#142847]">اقترح ميزة جديدة</h2>
      <label htmlFor="feature-name" className="mb-1 block text-sm">اسم الميزة</label>
      <input className="mb-3 w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 placeholder:text-[#52647A]" id="feature-name" placeholder="مثال: تذكير قبل الامتحان" value={featureName} onChange={(e) => setFeatureName(e.target.value)} required />
      <button type="submit" disabled={!canEdit} className={buttonClasses + " w-full disabled:opacity-50"}>إضافة الميزة</button>
    </form>
  );
}
