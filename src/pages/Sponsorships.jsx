import { useEffect, useState } from "react";
import { useChecklist } from "../hooks/useChecklist";
import { getSponsorships } from "../services/mokaApi";

const sponsorshipSteps = [
  "اقرأ سياسة عرض الإعلانات",
  "ميّز إعلانًا تجريبيًا من المحتوى",
  "تعرف إلى طريقة دعم المبادرات",
];

const sponsorshipLinks = [
  { href: "/Home.html", label: "القائمة الرئيسية" },
  { href: "/development-roadmap.html", label: "خارطة التطوير" },
];

function getSponsorshipLogoUrl(logoUrl) {
  if (logoUrl.startsWith("http://") || logoUrl.startsWith("https://")) {
    return logoUrl;
  }

  return `/${logoUrl.replace(/^\/+/, "")}`;
}

function Sponsorships() {
  const { completedSteps, completedCount, setStepCompleted } =
    useChecklist(sponsorshipSteps.length);
  const [sponsorships, setSponsorships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadSponsorships = async () => {
      try {
        const data = await getSponsorships();
        if (isMounted) {
          setSponsorships(data);
          setErrorMessage(null);
        }
      } catch {
        if (isMounted) {
          setErrorMessage("تعذر تحميل بيانات الرعايات.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadSponsorships();

    return () => {
      isMounted = false;
    };
  }, []);

  const activeSponsorships = sponsorships.filter((sponsorship) => sponsorship.isActive);
  const educationalAdsCount = activeSponsorships.filter(
    (sponsorship) => sponsorship.type === "educational-ad",
  ).length;
  const officialSponsorshipsCount = activeSponsorships.filter(
    (sponsorship) => sponsorship.type === "sponsorship",
  ).length;
  const summaryMetrics = [
    { value: educationalAdsCount, label: "نموذج إعلان تعليمي" },
    { value: officialSponsorshipsCount, label: "رعاية رسمية معلنة" },
    { value: 0, label: "رسوم مفروضة على الطالب" },
  ];

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/hover.css/2.3.1/css/hover-min.css" />
      <main dir="rtl" className="madarik-page">
        <header className="mb-5">
          <p className="text-sm font-bold text-[#2459DB]">دعم رحلة التعلّم</p>
          <h1 className="mt-1">الرعايات</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#52647A]">تعرّف إلى الجهات الداعمة مع فصل واضح بين الرعاية والمحتوى الدراسي.</p>
        </header>
        <div dir="rtl" className="m-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <section className="flex items-center gap-2 rounded-[15px] bg-white bg-[linear-gradient(#EAF1FF,#FFFFFF)] p-3 sm:col-span-3 lg:col-span-2">
            <p className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[white] text-[#FF0000]">🤝</p>
            <div>
              <strong className="m-1 block p-1 text-[17px]">رعايات واضحة وشفافة</strong>
              <p className="m-1 p-1 text-[12px] text-gray-500">عرّف المتعلم بالجهات الداعمة من دون خلط الإعلانات بالمناهج أو التأثير في نتائج الدراسة.</p>
              <strong className="m-1 p-1 text-[12px] text-[#2459DB]">جميع الإعلانات والعروض هنا أمثلة غير رسمية.</strong>
            </div>
          </section>

          {summaryMetrics.map((metric) => (
            <section key={metric.label} className="flex min-w-0 items-center justify-center rounded-[15px] bg-white p-3">
              <div className="text-center">
                <strong className="m-1 block p-1 text-[23px] font-bold">{metric.value}</strong>
                <p className="m-1 p-1 text-[12px] text-gray-500">{metric.label}</p>
              </div>
            </section>
          ))}
        </div>

        {/* القسم الثاني */}
        <div dir="rtl" className="m-4 flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap">
          {/* المربع الأول */}
          <section className="flex w-full min-w-0 flex-col gap-2 rounded-[15px] bg-[white] p-3 sm:min-w-[280px] sm:flex-[2] sm:w-auto">
            <div className="w-full">
              <section className="compact-disclosure">
                <h2 className="flex flex-wrap items-center justify-between gap-2 rounded-lg p-1 font-bold ">
                  <span>خطوات استخدام الصفحة</span>
                  <span dir="rtl" className="step-counter"><bdi>{completedCount}</bdi> من <bdi>{sponsorshipSteps.length}</bdi> خطوات</span>
                </h2>
                <div className="mt-2">
                  <p className="mb-2 text-sm text-gray-600">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>
                  {sponsorshipSteps.map((step, index) => (
                    <label key={step} className="mb-2 flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#EAF1FF] p-2">
                      <input type="checkbox" checked={completedSteps[index]} onChange={(event) => setStepCompleted(index, event.currentTarget.checked)} className="peer" />
                      <span className="text-sm text-black peer-checked:line-through peer-checked:text-gray-400">{step}</span>
                    </label>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex">
              {sponsorshipLinks.map((link) => (
                <a key={link.href} className="hvr-grow-shadow hvr-icon-wobble-horizontal m-3 block rounded-[10px] bg-[#2459DB] p-3 text-[12px] font-bold text-white hover:bg-[#1D46AD]" href={link.href}>
                  {link.label} <span className="hvr-icon inline-block">&gt;</span>
                </a>
              ))}
            </div>
            <hr className="my-2 border-gray-300" />
            <div>
              <h3 className="m-1 p-1 text-[14px] font-bold">ماذا تعني الرعاية؟</h3>
              <p className="m-1 p-1 text-[12px] text-gray-500">الدعم التعليمي غير ملزم للطلاب، ولا يمنح الجهة الراعية صلاحية التحكم بالمحتوى أو درجات الطلبة. الروابط الخارجية منفصلة عن أدوات التعلّم.</p>
            </div>
          </section>

          {/* المربع الثاني */}
          <section className="compact-disclosure flex w-full min-w-0 flex-col gap-3 rounded-[15px] border border-gray-200 bg-white p-4 sm:min-w-[250px] sm:flex-1 sm:w-auto">
            <h2 className="font-bold ">هدفي في هذا القسم</h2>
            <div className="mt-2">
              <p className="text-sm text-gray-600">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>

            {/*  الهدف الاسبوعي  */}
            <div className="flex flex-col gap-1 p-1">
              <label htmlFor="goal" className="text-[12px] font-bold text-gray-700 p-1">هدفي لهذا الأسبوع</label>
              <input id="goal" type="text" placeholder="مثال:أراجع 3 مواد ..." className="w-full rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-2 text-[12px] text-black p-1" />
            </div>

            {/* ملاحظاتي */}
            <div className="flex flex-col gap-1">
              <label htmlFor="notes" className="text-[12px] font-semibold text-gray-700 p-1">ملاحظاتي</label>
              <textarea id="notes" rows={3} placeholder="اكتب ملاحظة قصيرة..." className="w-full rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-2 text-[12px] text-black"></textarea>
            </div>

              <p className="mt-2 text-sm text-gray-600">الملاحظات شخصية وتجريبية؛ لا تظهر للطلاب الآخرين.</p>
            </div>
          </section>
        </div>

        {/* المربع الاخير بالصفحة */}
        <section className="m-[18px] flex h-auto min-h-[80px] items-center justify-between gap-6 rounded-[15px] bg-[linear-gradient(to_right,#142847,#1D46AD,#2459DB)] p-[25px]">
          <div className="min-w-0 flex-1">
            <h3 className="block p-[5px] text-[25px] font-bold text-white">ندعم التعليم، ونحافظ على تجربة هادئة للطالب 🎓</h3>
            <p className="p-[7px] text-[12px] text-gray-300">هذه الصفحة توضح كيف يمكن عرض الجهات الراعية والإعلانات مستقبلًا من دون التأثير في نتائج الأسئلة أو ترشيحات المواد.</p>
          </div>
        </section>

        <section className="m-2 p-2 text-right">
          <div className="mb-3 flex items-center justify-between gap-3">
            <strong className="text-[17px]">شركاء في دعم رحلتك التعليمية ✦</strong>
            <span className="rounded-[7px] border border-[#D2DCEA] bg-white px-3 py-2 text-[12px] font-bold text-gray-500">إعلانات ورعايات تجريبية</span>
          </div>

          <div className="flex flex-col gap-4">
            {errorMessage && <p role="alert" className="rounded-[8px] bg-red-50 p-3 text-[12px] text-red-700">{errorMessage}</p>}
            {isLoading ? (
              <p className="rounded-[10px] bg-white p-6 text-center text-[12px] text-gray-500">جارٍ تحميل الجهات...</p>
            ) : errorMessage && sponsorships.length === 0 ? null : activeSponsorships.length === 0 ? (
              <p className="rounded-[10px] bg-white p-6 text-center text-[12px] text-gray-500">لا توجد جهات نشطة حاليًا.</p>
            ) : (
              activeSponsorships.map((sponsorship) => {
                const isNajahUniversity = sponsorship.name === "جامعة النجاح الوطنية";
                const subtitle =
                  sponsorship.subtitle ||
                  (isNajahUniversity ? "An-Najah National University" : "");
                const heading =
                  sponsorship.heading ||
                  (isNajahUniversity ? "تعرّف على جامعة النجاح الوطنية" : "");
                const description =
                  isNajahUniversity && !sponsorship.heading
                    ? "مثال توضيحي لمساحة إعلان تعليمي داخل مَدارك. يمكنك زيارة الموقع الرسمي للجامعة لمعرفة المعلومات المنشورة هناك."
                    : sponsorship.description;
                const buttonText =
                  sponsorship.buttonText ||
                  (isNajahUniversity ? "استكشف موقع الجامعة الرسمي" : "زيارة الموقع");
                const disclaimer = isNajahUniversity ? "" : sponsorship.disclaimer || "";

                return (
                  <article key={sponsorship.id} dir="rtl" className="flex flex-col items-center justify-between gap-6 rounded-[20px] border border-[#cbddea] bg-[linear-gradient(115deg,#f3f9fa,#e3f1f5)] p-5 md:flex-row md:p-7">
                  <div className="min-w-0 flex-1 text-right">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-[#cbdedb] bg-white text-[25px] font-bold text-[#08766d] shadow-sm">
                        {sponsorship.logoUrl ? (
                          <img
                            src={getSponsorshipLogoUrl(sponsorship.logoUrl)}
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full rounded-[14px] object-contain p-1"
                          />
                        ) : (
                          isNajahUniversity ? "ن" : sponsorship.name.charAt(0)
                        )}
                      </div>
                      <div>
                        <strong className="block text-[20px] text-[#075b5a]">{sponsorship.name}</strong>
                        {subtitle && <p className="mt-1 text-[12px] text-[#66849a]">{subtitle}</p>}
                      </div>
                    </div>
                    {heading && (
                      <h3 className="mt-2 text-[24px] font-bold text-[#143b64]">{heading}</h3>
                    )}
                    <p className="mt-3 text-[12px] leading-6 text-[#66849a]">{description}</p>
                    {sponsorship.websiteUrl && (
                      <a href={sponsorship.websiteUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-3 rounded-[10px] bg-[#075b5a] px-5 py-3 text-[14px] font-bold text-white hover:bg-[#064947]">
                        {buttonText}
                        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3 w-3" fill="none">
                          <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    )}
                    {disclaimer && (
                      <p className="mt-4 text-[12px] text-[#7890a0]">{disclaimer}</p>
                    )}
                  </div>
                  {sponsorship.logoUrl && (
                    <div className="flex h-52 w-60 shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-transparent">
                      <img src={getSponsorshipLogoUrl(sponsorship.logoUrl)} alt={sponsorship.name} className="h-44 w-44 object-contain mix-blend-multiply" />
                    </div>
                  )}
                  </article>
                );
              })
            )}
          </div>
        </section>

        <p className="m-5 text-center text-[12px] text-gray-500">مهم: لا تُباع بيانات الطالب للمعلنين في هذا النموذج، ولا يتم إرسال بيانات الملف الشخصي لأي جهة؛ الروابط الخارجية تفتح مواقع مستقلة.</p>
      </main>
    </>
  );
}

export default Sponsorships;
