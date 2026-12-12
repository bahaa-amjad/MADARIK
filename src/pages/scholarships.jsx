import { readPageControls } from "../services/pageControls.js";
import { infoButtonClasses, panelClasses, primaryButtonClasses } from "../styles/tailwindClasses.js";
import FeaturedScholarship from "../components/scholarships/FeaturedScholarship.jsx";
import UniversityPrograms from "../components/scholarships/UniversityPrograms.jsx";
import ScholarshipFilters from "../components/scholarships/ScholarshipFilters.jsx";

const scholarshipsUrl = "https://www.najah.edu/ar/about/nnu-offices/finance-department/scholarships-and-grants/";

const scholarships = [
  { name: "منحة أبناء العاملين في الجامعة", description: "تغطي جزءًا من رسوم الساعات أو كاملها حسب المعدل والتخصص وشروط الجامعة.", section: 534134 },
  { name: "منحة أبناء العاملين في وزارة التعليم العالي", description: "منحة لعدد محدود من طلبة البكالوريوس، وفق ترشيح الوزارة وشروطها.", section: 534136 },
  { name: "منحة أوائل الثانوية العامة", description: "تغطية رسوم الساعات لأصحاب أعلى معدلات الثانوية بحسب الكلية، وفق شروط الجامعة والوزارة.", section: 534138 },
  { name: "منحة أساليب تدريس اللغة الإنجليزية", description: "دعم للطلبة المتفوقين الملتحقين بالتخصص، بحسب معدل الثانوية والمعدل الجامعي.", section: 534140 },
  { name: "منحة التخصصات المختلفة", description: "خصومات لتخصصات تختارها الجامعة سنويًا. التخصصات والنسب بتتغيّر حسب إعلان كل سنة.", section: 534144 },
  { name: "منح الدراسات العليا", description: "خصومات لطلبة الماجستير المؤهلين ضمن اتفاقيات الجامعة مع جهات عملهم.", section: 534146 },
];

const buttonClasses = "inline-block " + primaryButtonClasses + " px-4 text-sm";
const linkClasses = "text-sm font-medium text-[#2459DB] underline hover:text-[#1D46AD]";

export default function Scholarships() {
  const { scholarshipFilters, scholarshipAnnouncement } = readPageControls();

  function showComingSoon() {
    window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً 😂");
  }

  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <h1 className="text-3xl font-extrabold text-[#142847]">المنح الدراسية</h1>
        <p className="mt-2 text-base leading-relaxed text-[#52647A]">استكشف المنح الدراسية، وشروطها، والجامعات والتخصصات المتاحة.</p>
      </header>
      {scholarshipAnnouncement && (
        <section aria-label="إعلان المنح" className="mb-5 rounded-xl border border-[#D2DCEA] bg-[#EAF1FF] p-4">
          <h2 className="font-bold text-[#142847]">إعلان المنح</h2>
          <p className="mt-1 whitespace-pre-wrap break-words text-[#142847]">{scholarshipAnnouncement}</p>
        </section>
      )}

      <FeaturedScholarship scholarshipsUrl={scholarshipsUrl} buttonClasses={buttonClasses} linkClasses={linkClasses} />

      <section aria-labelledby="scholarship-list-title" className="mb-6">
        <h2 id="scholarship-list-title" className="mb-1 text-xl font-bold text-[#142847]">منح جامعة النجاح</h2>
        <p className="mb-3 text-sm text-[#52647A]">راجع الإعلان الرسمي للتأكد من الشروط ومواعيد التقديم.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {scholarships.map((scholarship) => (
            <article key={scholarship.name} className={panelClasses}>
              <h3 className="font-bold text-[#142847]">
                <a href={scholarshipsUrl + "#heading--" + scholarship.section} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#2459DB]">
                  {scholarship.name}
                </a>
              </h3>
              <p className="mt-2 text-sm text-[#52647A]">{scholarship.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <a href={scholarshipsUrl} target="_blank" rel="noopener noreferrer" className={linkClasses}>المصدر الرسمي لمنح جامعة النجاح</a>
          <button type="button" onClick={showComingSoon} className={infoButtonClasses}>
            التقديم عبر مدارك
          </button>
        </div>
      </section>

      <div className={"grid grid-cols-1 items-start gap-4" + (scholarshipFilters ? " lg:grid-cols-4" : "")}>
        <UniversityPrograms buttonClasses={buttonClasses} linkClasses={linkClasses} />
        {scholarshipFilters && <ScholarshipFilters buttonClasses={buttonClasses} />}
      </div>

      <a href={import.meta.env.BASE_URL + "Home.html"} className={linkClasses + " mt-5 inline-block"}>العودة إلى الصفحة الرئيسية</a>
    </main>
  );
}
