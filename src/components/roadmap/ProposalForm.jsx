import { panelClasses, smallPrimaryButtonClasses } from "../../styles/tailwindClasses.js";

export default function ProposalForm({ addFeature, canEdit }) {
  function submitProposal(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = new FormData(form).get("featureName").trim();
    if (!canEdit || !name) return;

    addFeature(name);
    form.reset();
  }

  return (
    <form onSubmit={submitProposal} className={panelClasses}>
      <h2 className="mb-3 text-lg font-bold text-navy">اقترح ميزة جديدة</h2>
      <label htmlFor="feature-name" className="mb-1 block text-sm">اسم الميزة</label>
      <input className="mb-3 w-full rounded-lg border border-line bg-white px-3 py-2 placeholder:text-muted" id="feature-name" placeholder="مثال: تذكير قبل الامتحان" name="featureName" required />
      <button type="submit" disabled={!canEdit} className={smallPrimaryButtonClasses + " w-full disabled:opacity-50"}>إضافة الميزة</button>
    </form>
  );
}
