import { infoButtonClasses, panelClasses } from "../../styles/tailwindClasses.js";
import showComingSoon from "../../pages/showComingSoon.js";

export default function DevelopmentStages() {
  return (
    <section className={panelClasses}>
      <h2 className="mb-3 text-lg font-bold text-navy">حالات التطوير</h2>
      <ul className="mb-3 grid grid-cols-2 gap-2 text-sm">
        <li>مقترحة <span className="block text-muted">وصلت كفكرة جديدة</span></li>
        <li className="text-primary">قيد التصويت <span className="block text-muted">الطلاب بصوّتوا عليها</span></li>
        <li className="text-warning">قيد التطوير <span className="block text-muted">التيم عم يشتغل عليها</span></li>
        <li className="text-success">تم الإطلاق <span className="block text-muted">صارت متاحة بالموقع</span></li>
      </ul>
      <button type="button" onClick={showComingSoon} className={infoButtonClasses}>شرح مراحل التطوير</button>
    </section>
  );
}
