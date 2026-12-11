import { useEffect, useRef } from "react";
import { Link } from "react-router";

const shortcuts = [
  { to: "/react/saved-items", icon: "bookmark", title: "المحفوظات", description: "ارجع إلى الدروس والمصادر التي حفظتها." },
  { to: "/react/level-analysis", icon: "chart-pie", title: "تحليل المستوى", description: "راجع إنجازك ومستوى المواد." },
  { to: "/react/curriculum-search", icon: "search", title: "البحث في المنهاج", description: "اعثر على مادة أو درس بسرعة." },
  { to: "/react/challenges", icon: "award", title: "التحديات", description: "أكمل التحديات واكسب الشارات والكؤوس." },
  { to: "/react/madarik-lab", icon: "flask-conical", title: "مختبر مَدارك", description: "استكشف سبع تجارب وأدوات تعليمية تفاعلية." },
  { to: "/react/notifications", icon: "bell", title: "الإشعارات", description: "تابع آخر المستجدات والتنبيهات." },
  { to: "/react/smart-assistant", icon: "bot", title: "المساعد الذكي", description: "اسأل عن موضوع واحصل على شرح مبسّط." },
  { to: "/react/sponsorships", icon: "heart-handshake", title: "الشركاء والرعايات", description: "اطّلع على الجهات الداعمة لمَدارك." },
  { to: "/react/development-roadmap", icon: "route", title: "خارطة التطوير", description: "تعرّف إلى الميزات القادمة وساهم برأيك." },
  { to: "/react/personal-profile", icon: "user-round", title: "الملف الشخصي", description: "راجع بيانات ملفك الشخصي." },
  { to: "/react/scholarships", icon: "graduation-cap", title: "المنح الدراسية", description: "استكشف المنح ومعلومات التقديم." },
];

const progressItems = [
  { icon: "chart-pie", value: "0%", label: "إنجاز المواد الفعلي" },
  { icon: "clock-3", value: "—", label: "يومًا لأقرب امتحان أضفته" },
  { icon: "star", value: "0", label: "شارات مكتسبة" },
  { icon: "flame", value: "0", label: "دقيقة تركيز مسجلة" },
];

const upcomingFeatures = [
  {
    icon: "clipboard-check",
    title: "جرّب امتحانًا",
    description: "التجارب الامتحانية المستقلة غير متاحة حاليًا.",
  },
  {
    icon: "timer",
    title: "أوضاع التركيز",
    description: "جلسات التركيز وتتبعها ليست متاحة بعد.",
  },
  {
    icon: "messages-square",
    title: "منتدى مَدارك الدراسي",
    description: "مساحة النقاش والتعاون الدراسي قيد الإعداد.",
  },
  {
    icon: "book-copy",
    title: "تبادل الكتب والملخصات",
    description: "مبادرة مشاركة الكتب والملخصات ستتوفر لاحقًا.",
  },
];

function QuickAccessCard({ item }) {
  return (
    <Link
      to={item.to}
      className="group flex min-h-[168px] flex-col items-start rounded-2xl border border-[#D2DCEA] bg-white p-4 text-right shadow-sm transition hover:-translate-y-0.5 hover:border-[#2459DB] hover:shadow-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2459DB] sm:p-5"
    >
      <span className="grid size-11 place-items-center rounded-xl bg-[#EAF1FF] text-[#2459DB] transition group-hover:bg-[#2459DB] group-hover:text-white">
        <i data-lucide={item.icon} className="h-5 w-5" aria-hidden="true"></i>
      </span>
      <strong className="mt-3 text-base font-bold text-[#142847]">{item.title}</strong>
      <span className="mt-1 text-sm leading-relaxed text-[#52647A]">{item.description}</span>
      <span className="mt-auto pt-4 text-sm font-bold text-[#2459DB]">افتح الصفحة <span aria-hidden="true">←</span></span>
    </Link>
  );
}

function UpcomingFeatureCard({ feature }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-dashed border-[#D2DCEA] bg-[#F7F9FC] p-5">
      <span className="grid size-11 place-items-center rounded-xl bg-[#EAF1FF] text-[#2459DB]">
        <i data-lucide={feature.icon} className="h-5 w-5" aria-hidden="true"></i>
      </span>
      <h3 className="mt-3 text-base font-bold text-[#142847]">{feature.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52647A]">{feature.description}</p>
      <span className="mt-4 inline-flex w-fit rounded-full bg-[#EAF1FF] px-3 py-1.5 text-sm font-bold text-[#2459DB]">قريبًا</span>
    </article>
  );
}

function Home() {
  const page = useRef(null);

  useEffect(() => {
    window.lucide?.createIcons({ root: page.current });
  }, []);

  return (
    <main ref={page} id="home" dir="rtl" aria-labelledby="home-title" className="home-page">
      {/* هان الشغل لمحمد جرادات */}
      <div className="space-y-6 sm:space-y-8">
        {/* الشغل على المربع الثاني */}
        <header className="rounded-3xl bg-[#142847] p-5 text-white shadow-lg shadow-[#142847]/10 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="min-w-0 flex-1">
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-[#EAF1FF]">منصتك للتعلّم والدراسة</span>
              <h1 id="home-title" className="mt-4 text-3xl font-black leading-tight text-balance sm:text-4xl">أهلًا بك في مَدارك</h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/85">كل درس تقطعه يقرّبك من هدفك. ابدأ بمادتك، رتّب خطتك، وتابع تقدّمك بخطوات واضحة.</p>
              {/* صفحة موادي */}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/react/subjects" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-base font-bold text-[#142847] transition hover:bg-[#EAF1FF] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">اذهب إلى موادي</Link>
                <Link to="/react/my-study-plan" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/35 bg-white/10 px-5 py-3 text-base font-bold text-white transition hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white">افتح خطتي الدراسية</Link>
              </div>
            </div>
            <div className="hidden w-56 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-5 text-center md:flex">
              <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-[#EAF1FF]">
                <i data-lucide="book-open-check" className="h-7 w-7" aria-hidden="true"></i>
              </span>
              <strong className="text-base">رحلتك تبدأ بخطوة</strong>
              <span className="text-sm leading-relaxed text-[#EAF1FF]">اختر درسًا، ثم تابع تقدّمك من خطتك الدراسية.</span>
            </div>
          </div>
        </header>

        {/* المخطط اليومي */}
        {/* المساعد الذكي الخخ */}
        <section aria-labelledby="quick-access-title" className="rounded-3xl border border-[#D2DCEA] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#2459DB]">كل ما تحتاجه في مكان واحد</p>
              <h2 id="quick-access-title" className="mt-1 text-xl font-black text-[#142847] sm:text-2xl">الوصول السريع</h2>
            </div>
            <span className="text-sm text-[#52647A]">اختر خدمة للمتابعة</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shortcuts.map((item) => <QuickAccessCard key={item.to} item={item} />)}
          </div>
        </section>

        {/* الشغل على المربع الخامس */}
        {/* الانجازات المحققه */}
        <section aria-labelledby="progress-title" className="rounded-3xl border border-[#D2DCEA] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4">
            <p className="text-sm font-bold text-[#2459DB]">خطوة بخطوة</p>
            <h2 id="progress-title" className="mt-1 text-xl font-black text-[#142847] sm:text-2xl">تقدّمك الدراسي</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {progressItems.map((item) => (
              <article key={item.label} className="flex min-h-24 items-center gap-4 rounded-2xl border border-[#D2DCEA] bg-[#F7F9FC] p-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#EAF1FF] text-[#2459DB]">
                  <i data-lucide={item.icon} className="h-6 w-6" aria-hidden="true"></i>
                </span>
                <div>
                  <strong className="block text-2xl font-black text-[#142847]">{item.value}</strong>
                  <p className="mt-1 text-sm leading-relaxed text-[#52647A]">{item.label}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 rounded-xl bg-[#EAF1FF] px-4 py-3 text-sm leading-relaxed text-[#142847]">أنجزت 0 مهمة، وسجّلت 0 إجابة، ودرست 0 دقيقة تركيز.</p>
        </section>

        {/* الشغل على المربع الثالث */}
        <section aria-labelledby="rescue-title" className="flex flex-col justify-between gap-5 rounded-3xl border border-[#D2DCEA] bg-white p-5 shadow-sm sm:p-6 md:flex-row md:items-center">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-[#2459DB]">دعم الطلاب المتراكمين</p>
            <h2 id="rescue-title" className="mt-1 text-xl font-black text-[#142847] sm:text-2xl">مَدارك إنقاذ — ارجع وافهم من الأساس</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52647A]">خايف من التراكم؟ اختبر مهاراتك، اعرف أول فجوة عندك، وابدأ مسار علاج أو خطة طوارئ حسب وقتك.</p>
          </div>
          <Link to="/react/madarik-aniqadh" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-[#2459DB] px-5 py-3 text-base font-bold text-white transition hover:bg-[#1D46AD] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2459DB]">ابدأ مسار الإنقاذ <span className="mr-2" aria-hidden="true">←</span></Link>
        </section>

        {/* الشغل على المربع الاول */}
        {/* المربع الرابع */}
        <section aria-labelledby="coming-soon-title" className="rounded-3xl border border-[#D2DCEA] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5">
            <p className="text-sm font-bold text-[#2459DB]">ميزات نعمل عليها</p>
            <h2 id="coming-soon-title" className="mt-1 text-xl font-black text-[#142847] sm:text-2xl">قريبًا في مَدارك</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {upcomingFeatures.map((feature) => <UpcomingFeatureCard key={feature.title} feature={feature} />)}
          </div>
        </section>

        <section aria-labelledby="sponsors-title" className="rounded-3xl border border-[#D2DCEA] bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#2459DB]">مسارات وفرص تعليمية</p>
              <h2 id="sponsors-title" className="mt-1 text-xl font-black text-[#142847] sm:text-2xl">شركاء في دعم رحلتك التعليمية</h2>
            </div>
            <span className="rounded-full border border-[#D2DCEA] bg-[#F7F9FC] px-3 py-2 text-sm font-bold text-[#52647A]">إعلانات ورعايات تجريبية</span>
          </div>
          <article className="flex flex-col items-center gap-5 rounded-2xl border border-[#D2DCEA] bg-[#F7F9FC] p-5 sm:p-6 md:flex-row md:justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#52647A]">An-Najah National University</p>
              <h3 className="mt-1 text-xl font-black text-[#142847]">جامعة النجاح الوطنية</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#52647A]">تعرّف إلى البرامج الأكاديمية والمعلومات المتعلقة بالقبول، وانتقل إلى الموقع الرسمي لجامعة النجاح الوطنية.</p>
              <a href="https://www.najah.edu/ar/" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#142847] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#2459DB] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2459DB]">استكشف الموقع الرسمي <span className="mr-2" aria-hidden="true">↗</span></a>
            </div>
            <img src={import.meta.env.BASE_URL + "image/An-Najah-National-University.png"} alt="شعار جامعة النجاح الوطنية" className="h-40 w-40 shrink-0 object-contain sm:h-48 sm:w-48" />
          </article>
        </section>

        <p className="pb-2 text-center text-sm text-[#52647A]">الصفحة الرئيسية لموقع مَدارِك — أهلًا وسهلًا بك</p>
        {/*هاي نهاي محددة الصفحة كاملة*/}
        {/*ما حدا يكتب كود بعد هذا السطر*/}
      </div>
    </main>
  );
}

export default Home;
