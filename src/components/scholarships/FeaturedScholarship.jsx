import useToggle from "../../hooks/useToggle.js";
import { scholarshipButtonClasses, textLinkClasses } from "../../styles/tailwindClasses.js";

export default function FeaturedScholarship({ scholarshipsUrl }) {
  const { isOpen: showTerms, toggle: toggleTerms } = useToggle();

  return (
    <section aria-labelledby="najah-title" className="mb-5 rounded-xl bg-navy p-5 text-white shadow-sm sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-primary-soft">جامعة — نابلس، فلسطين</p>
          <h2 id="najah-title" className="mt-1 text-2xl font-bold sm:text-3xl">جامعة النجاح الوطنية</h2>
          <p className="mt-2 text-primary-soft">تعرّف على منح الجامعة واستكشف التخصصات اللي بتناسبك.</p>
        </div>
        <button id="toggle-terms" type="button" aria-expanded={showTerms} aria-controls="terms" onClick={toggleTerms} className={scholarshipButtonClasses}>{showTerms ? "إخفاء شروط المنحة" : "عرض شروط المنحة"}</button>
      </div>

      <h2 className="mt-5 text-lg font-bold">منحة التفوق الدراسي</h2>
      <p className="mt-1 text-sm text-primary-soft">خصم 33% أو 50% من رسوم الساعات المسجّلة، حسب المعدل التراكمي وشروط الجامعة.</p>

      <div id="terms" hidden={!showTerms} className="mt-4 rounded-lg bg-primary-soft p-4 text-ink">
        <h3 className="mb-2 font-bold text-navy">شروط منحة التفوق</h3>
        <ul className="mb-3 list-disc space-y-1 ps-5 text-sm">
          <li>خصم 50% لمعدل 90% أو 3.65 فأعلى.</li>
          <li>خصم 33% لمعدل بين 85% و89.9% أو بين 3.50 و3.64.</li>
          <li>الانتظام في برنامج دبلوم أو بكالوريوس، واستيفاء شرط المعدل لفصلين منتظمين على الأقل دون الصيفي، مع اجتياز 24 ساعة معتمدة على الأقل.</li>
          <li>للطلاب المحوّلين شروط إضافية موضّحة على موقع الجامعة.</li>
        </ul>
        <a href={scholarshipsUrl + "#heading--534132"} target="_blank" rel="noopener noreferrer" className={textLinkClasses}>شروط المنحة على موقع الجامعة</a>
      </div>
    </section>
  );
}
