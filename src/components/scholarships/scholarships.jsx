import { readPageControls } from "../../services/pageControls.js";
import { infoButtonClasses, panelClasses, textLinkClasses } from "../../styles/tailwindClasses.js";
import FeaturedScholarship from "./FeaturedScholarship.jsx";
import UniversityPrograms from "./UniversityPrograms.jsx";
import ScholarshipFilters from "./ScholarshipFilters.jsx";
import showComingSoon from "../../pages/showComingSoon.js";

const scholarshipsUrl = "https://www.najah.edu/ar/about/nnu-offices/finance-department/scholarships-and-grants/";

const scholarships = [
  { name: "منحة أبناء العاملين في الجامعة", description: "تغطي جزءًا من رسوم الساعات أو كاملها حسب المعدل والتخصص وشروط الجامعة.", section: 534134 },
  { name: "منحة أبناء العاملين في وزارة التعليم العالي", description: "منحة لعدد محدود من طلبة البكالوريوس، وفق ترشيح الوزارة وشروطها.", section: 534136 },
  { name: "منحة أوائل الثانوية العامة", description: "تغطية رسوم الساعات لأصحاب أعلى معدلات الثانوية بحسب الكلية، وفق شروط الجامعة والوزارة.", section: 534138 },
  { name: "منحة أساليب تدريس اللغة الإنجليزية", description: "دعم للطلبة المتفوقين الملتحقين بالتخصص، بحسب معدل الثانوية والمعدل الجامعي.", section: 534140 },
  { name: "منحة التخصصات المختلفة", description: "خصومات لتخصصات تختارها الجامعة سنويًا. التخصصات والنسب بتتغيّر حسب إعلان كل سنة.", section: 534144 },
  { name: "منح الدراسات العليا", description: "خصومات لطلبة الماجستير المؤهلين ضمن اتفاقيات الجامعة مع جهات عملهم.", section: 534146 },
];

export default function Scholarships() {
  const { scholarshipFilters, scholarshipAnnouncement } = readPageControls();

  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <h1 className="text-3xl font-extrabold text-navy">المنح الدراسية</h1>
        <p className="mt-2 text-base leading-relaxed text-muted">استكشف المنح الدراسية، وشروطها، والجامعات والتخصصات المتاحة.</p>
      </header>
      {scholarshipAnnouncement && (
        <section aria-label="إعلان المنح" className="mb-5 rounded-xl border border-line bg-primary-soft p-4">
          <h2 className="font-bold text-navy">إعلان المنح</h2>
          <p className="mt-1 whitespace-pre-wrap break-words text-navy">{scholarshipAnnouncement}</p>
        </section>
      )}

      <FeaturedScholarship scholarshipsUrl={scholarshipsUrl} />

      <section aria-labelledby="scholarship-list-title" className="mb-6">
        <h2 id="scholarship-list-title" className="mb-1 text-xl font-bold text-navy">منح جامعة النجاح</h2>
        <p className="mb-3 text-sm text-muted">راجع الإعلان الرسمي للتأكد من الشروط ومواعيد التقديم.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scholarships.map((scholarship) => (
            <article key={scholarship.name} className={panelClasses}>
              <h3 className="font-bold text-navy">
                <a href={scholarshipsUrl + "#heading--" + scholarship.section} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{scholarship.name}</a>
              </h3>
              <p className="mt-2 text-sm text-muted">{scholarship.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a href={scholarshipsUrl} target="_blank" rel="noopener noreferrer" className={textLinkClasses}>المصدر الرسمي لمنح جامعة النجاح</a>
          <button type="button" onClick={showComingSoon} className={infoButtonClasses}>التقديم عبر مدارك</button>
        </div>
      </section>

      <div className={scholarshipFilters ? "grid items-start gap-4 lg:grid-cols-4" : ""}>
        <UniversityPrograms />
        {scholarshipFilters && <ScholarshipFilters />}
      </div>

      <a href={import.meta.env.BASE_URL + "Home.html"} className={textLinkClasses + " mt-5 inline-block"}>العودة إلى الصفحة الرئيسية</a>
    </main>
  );
}
