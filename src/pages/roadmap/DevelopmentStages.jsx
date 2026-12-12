import { infoButtonClasses, panelClasses } from "../../styles/tailwindClasses.js";
import showComingSoon from "../showComingSoon.js";

export default function DevelopmentStages() {
  return (
    <section className={panelClasses}>
      <h2 className="mb-3 text-lg font-bold text-[#142847]">حالات التطوير</h2>
      <ul className="mb-3 grid grid-cols-2 gap-2 text-sm">
        <li>مقترحة <span className="block text-[#52647A]">وصلت كفكرة جديدة</span></li>
        <li className="text-[#2459DB]">قيد التصويت <span className="block text-[#52647A]">الطلاب بصوّتوا عليها</span></li>
        <li className="text-[#92400E]">قيد التطوير <span className="block text-[#52647A]">التيم عم يشتغل عليها</span></li>
        <li className="text-[#166534]">تم الإطلاق <span className="block text-[#52647A]">صارت متاحة بالموقع</span></li>
      </ul>
      <button type="button" onClick={showComingSoon} className={infoButtonClasses}>
        شرح مراحل التطوير
      </button>
    </section>
  );
}
