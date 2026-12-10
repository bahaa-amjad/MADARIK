import { useEffect, useRef } from "react";

const shortcuts = [
  { href: "my-study-plan.html", icon: "timer", title: "خطتي الدراسية", description: "رتّب دراستك" },
  { href: "saved-items.html", icon: "star", title: "المحفوظات", description: "مصادرك المفضلة" },
  { href: "level-analysis.html", icon: "chart-pie", title: "تحليل المستوى", description: "تابع نتائجك" },
  { href: "focus-mode.html", icon: "clock", title: "اوضاع التركيز", description: "اختر هدفك ونخلص من المشتتات" },
  { href: "curriculum-search.html", icon: "search", title: "البحث داخل المنهاج", description: "اعثر على درسك" },
  { href: "challenges.html", icon: "award", title: "التحديات", description: "اكسب الشارات" },
  { href: "notifications.html", icon: "bell", title: "الإشعارات", description: "أخر المستجدات" },
  { href: "sponsorships.html", icon: "heart", title: "الشركاء والرعايات", description: "اطلع على الدعم" },
];

const progressItems = [
  { icon: "chart-pie", value: "0%", label: "إنجاز المواد الفعلي", iconClass: "bg-[#EAF1FF] text-[#2459DB]" },
  // المربع الثاني
  { icon: "clock", value: "—", label: "يومًا لأقرب امتحان أضفته", iconClass: "bg-[#FFF8E3] text-[#FFC417]" },
  // المربع الثالث
  { icon: "star", value: "0", label: "شارات مكتسبة", iconClass: "bg-[#E4FFC7] text-[#84FF00]" },
  // المربع الرابع
  { icon: "flame", value: "0", label: "دقيقة تركيز مسجلة", iconClass: "bg-[#FFD1D1] text-[#FF0000]" },
];

const nextStepCards = [
  {
    title: "✨ المساعد الذكي جاهز لمساعدتك",
    description: "اسأل عن موضوع من محتوى المادة واحصل على شرح مبسط.",
    href: "smart-assistant.html",
    linkText: "افتح المساعد الذكي",
    className: "border-[#c8efe5] bg-[linear-gradient(to_left,#c8efe5,#D1F0E8,#E4F5F1)]",
  },
  {
    title: "🎯 ساهم في تطوير مَدارك",
    description: "صوّت للميزة التي تتمنى إضافتها في الإصدار القادم.",
    href: "development-roadmap.html",
    linkText: "صوت الان",
    className: "border-[#FFFFFF] bg-[linear-gradient(to_left,#EAF1FF,#FFFFFF)]",
  },
];

function Home() {
  const page = useRef(null);

  useEffect(() => {
    window.lucide?.createIcons({ root: page.current });
  }, []);

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/hover.css/2.3.1/css/hover-min.css" />
      {/* هان الشغل لمحمد جرادات */}
      <main ref={page} className="mr-0 pt-36 px-6 pb-6">
        {/* الشغل على المربع الاول */}
        <section className="m-[18px] flex items-center justify-between rounded-[15px] border border-[#D2DCEA] bg-[linear-gradient(to_right,#EAF1FF,#FFFFFF)] p-[13px] text-[15px]">
          <div>
            <h3 className="block font-bold">🧰 مكتبة أدوات مَدارك — 40 طريقة جديدة للتعلّم</h3>
            <p className="m-[5px] p-[5px] text-[13px] text-[#7b899e]">سبورة ذكية، بطاقات، محاكاة امتحانات، خرائط مفاهيم، أدوات وصول ودليل جامعي.</p>
          </div>
          <a href="subjects.html" className="hvr-grow-shadow hvr-icon-wobble-horizontal rounded-[10px] bg-[#2459DB] p-3.5 text-[12px] font-bold text-white hover:bg-[#1D46AD]">افتح مكتبة الأدوات <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        {/* الشغل على المربع الثاني */}
        <section className="m-[18px] flex h-auto min-h-[200px] items-center justify-between gap-6 rounded-[15px] bg-[linear-gradient(to_right,#142847,#1D46AD,#2459DB)] p-[25px]">
          <div className="min-w-0 flex-1">
            <span className="inline-block -translate-y-3 rounded-[5px] bg-[#B9FFA6] p-[5px] text-[12px] font-bold text-[#008000]">رحلتك لهذا الأسبوع</span>
            <h3 className="block p-[5px] text-[30px] font-bold text-white">كل درس تقطعه... أقرب لهدفك 🎓</h3>
            <p className="p-[7px] text-[12px] text-white">واصل التعلّم، حلّ الأسئلة، وراقب تقدّمك بخطوات واضحة. جاهز لجلسة جديدة اليوم؟</p>
            <div className="mt-[18px] flex flex-wrap gap-[10px]">
              <a href="subjects.html" className="inline-block rounded-[10px] bg-white p-3.5 text-[12px] font-bold text-[#142847] hover:bg-[#EAF1FF] hvr-icon-wobble-horizontal">اذهب إلى موادي <span className="hvr-icon inline-block">&gt;</span></a>
              <a href="subjects.html" className="inline-block rounded-[10px] border-[#D2DCEA] bg-[#EAF1FF] p-3.5 text-[12px] font-bold text-[#142847] hover:bg-[#D2DCEA]">جرب امتحاناً 🕐</a>
            </div>
          </div>
          <div className="grid h-[110px] w-[110px] shrink-0 place-items-center rounded-[33px] border border-[#fff4] bg-[rgba(255,0,0,0.067)] text-[76px] shadow-[0_14px_25px_#0019,inset_0_0_25px_#ffffff14]">📖</div>
        </section>

        {/* الشغل على المربع الثالث */}
        <section className="m-[18px] flex items-center justify-between rounded-[15px] bg-[linear-gradient(to_right,#003006,#004F09,#008711)] p-[13px] text-[15px]">
          <div>
            <p className="m-[5px] p-[5px] text-[13px] text-[#a9b4c4]">ميزة رئيسية • دعم الطلاب المتراكمين</p>
            <h3 className="block p-[5px] text-[20px] font-bold text-white">🛟 مَدارك إنقاذ — ارجع افهم من الأساس</h3>
            <p className="m-[5px] p-[5px] text-[13px] text-[#a9b4c4]">خايف من التراكم؟ اختبر مهاراتك، اعرف أول فجوة عندك، وابدأ مسار علاج أو خطة طوارئ حسب وقتك.</p>
          </div>
          <a href="madarik-aniqadh.html" className="hvr-grow-shadow hvr-icon-wobble-horizontal rounded-[10px] bg-white p-3.5 text-[12px] font-bold text-[#142847] hover:bg-[#D2DCEA]">ابدأ الانقاذ <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        {/* المربع الرابع */}
        <section className="m-[18px] flex items-center justify-between rounded-[15px] border border-[#ffd700] bg-[linear-gradient(110deg,#ffe8af,#ffffff)] p-[13px] text-[15px]">
          <div>
            <h3 className="block p-[5px] text-[19px] font-bold text-[#936415]">كؤوس مَدارك — تعلّم واكسب مكافآت!</h3>
            <p className="m-[5px] p-[5px] text-[13px] text-[#936415]">أكمل إنجازين مختلفين يوميًا لكسب كأس ودنانير افتراضية. والذهب لوقت الدراسة النشط، حتى 60 دقيقة يوميًا.</p>
          </div>
          <a href="challenges.html" className="hvr-grow-shadow hvr-icon-wobble-horizontal rounded-[10px] bg-[#2459DB] p-3.5 text-[12px] font-bold text-white hover:bg-[#1D46AD]">محفظتي والترتيب <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        {/* المخطط اليومي */}
        <div dir="rtl" className="m-2 grid grid-cols-1 gap-3 p-2 sm:grid-cols-2 lg:grid-cols-4">
          {shortcuts.map((shortcut) => (
            <a key={shortcut.title} href={shortcut.href} className="group hvr-sweep-to-bottom block w-full min-w-0 overflow-hidden rounded-[10px] bg-white p-4 before:!bg-[#142847]">
              <div className="relative z-10">
                <i data-lucide={shortcut.icon} className="h-8 w-8"></i>
                <strong className="mt-2 block text-[15px]">{shortcut.title}</strong>
                <p className="mt-1 text-[13px] text-gray-500">{shortcut.description}</p>
              </div>
            </a>
          ))}
        </div>

        {/* الشغل على المربع الخامس */}
        <section className="m-[18px] flex items-center justify-between rounded-[15px] bg-[linear-gradient(to_right,#142847,#1D46AD,#2459DB)] p-[13px] text-[15px]">
          <div>
            <strong className="block p-[4px] text-[20px] font-bold text-white">إنجازك الحقيقي يبدأ من أول مهمة</strong>
            <p className="m-[4px] p-[4px] text-[13px] text-[#a9b4c4]">أنجزت 0 مهمة، سجّلت 0 إجابة، ودرست 0 دقيقة تركيز.</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <a href="my-study-plan.html" className="rounded-[10px] bg-white p-3.5 text-[12px] font-bold text-[#142847] hover:bg-[#D2DCEA]">أضف مهمة</a>
            <a href="level-analysis.html" className="rounded-[10px] bg-white p-3.5 text-[12px] font-bold text-[#142847] hover:bg-[#D2DCEA]">شاهد تحليلك</a>
          </div>
        </section>

        <section className="m-2 p-2 text-right">
          <div className="mb-3 flex items-center justify-between gap-3">
            <strong className="text-[17px]">شركاء في دعم رحلتك التعليمية ✦</strong>
            <span className="rounded-[7px] border border-[#D2DCEA] bg-white px-3 py-2 text-[10px] font-bold text-gray-500">إعلانات ورعايات تجريبية</span>
          </div>
          <div className="flex items-center justify-between gap-6 rounded-[10px] border border-[#D2DCEA] bg-[linear-gradient(to_right,#F5FFF5,#E8FFE8,#E0FFE0)] p-5">
            <div>
              <strong className="text-[20px] text-[#193d32]">جامعة النجاح الوطنية</strong>
              <p className="m-2 p-[1px] text-[12px] text-gray-500">An-Najah National University</p>
              <strong className="text-[24px] text-[#193d32]">اكتشف مسارك الجامعي القادم 🎓</strong>
              <p className="m-2 p-[1px] text-[12px] text-gray-500">تعرّف إلى البرامج الأكاديمية والمعلومات المتعلقة بالقبول، وانتقل إلى الموقع الرسمي لجامعة النجاح الوطنية.</p>
              <a href="https://www.najah.edu/ar/" target="_blank" rel="noreferrer" className="mt-4 m-1 inline-flex rounded-[5px] bg-[#193d32] px-5 py-3 text-[14px] font-bold text-white hover:bg-[#235444]">استكشف موقع الجامعه الرسمي &gt;</a>
            </div>
            <img src="/image/An-Najah-National-University.png" alt="An-Najah National University" className="h-45 w-45 shrink-0 object-contain" />
          </div>
        </section>

        <section className="m-4 flex items-center justify-between rounded-[15px] border border-[#D2DCEA] bg-[#FFFFFF] p-4 p-[13px]">
          <div>
            <strong className="m-1 block p-1 text-[15px]">جديد في مَدارك: مختبر التجارب السبعة</strong>
            <p className="m-1 p-1 text-[11px] text-gray-500">اصطد الخطأ، جرّب القوانين، علّم طالبًا، وصمّم أسئلتك الخاصة.</p>
          </div>
          <a href="madarik-lab.html" className="hvr-grow-shadow hvr-icon-wobble-horizontal m-1 rounded-[10px] bg-[#2459DB] p-3 text-[13.5px] font-bold text-[#FFFFFF] hover:bg-[#1D46AD]">استكشف المختبر <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        <section className="m-4 flex items-center justify-between rounded-[15px] border border-[#D2DCEA] bg-[linear-gradient(to_right,#F4FFED,#E8FFD9,#E0FFCC)] p-4 p-[13px]">
          <div>
            <strong className="m-1 block p-1 text-[15px] text-[#142847]">💬 منتدى مَدارك الدراسي — اسأل وتعاون بأدب</strong>
            <p className="m-1 p-1 text-[11px] text-gray-500">نقاشات دراسية، تعليقات وإعجابات ومحفوظات، وفق ضوابط واضحة لاحترام الطلاب وخصوصيتهم.</p>
          </div>
          <a href="subjects.html" className="hvr-grow-shadow hvr-icon-wobble-horizontal m-1 rounded-[10px] bg-[#2459DB] p-3 text-[13px] font-bold text-[#FFFFFF] hover:bg-[#1D46AD]">ادخل المنتدى <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        <section className="m-4 flex items-center justify-between rounded-[15px] border border-[#D2DCEA] bg-[linear-gradient(to_right,#FFFFFF,#EAF1FF,#D2DCEA)] p-4 p-[25px]">
          <div>
            <span className="inline-block -translate-y-3 rounded-[5px] bg-[#B9FFA6] px-2 py-1 p-[5px] text-[12px] font-bold text-[#008000]">📚 مبادرة مدارك</span>
            <h3 className="block p-[5px] text-[20px] font-bold text-[#000000]">كتابك القديم قد يساعد طالبًا جديدًا</h3>
            <p className="p-[7px] text-[13px] text-gray-500">تبرع بكتبك وملخصاتك أو ابحث عمّا تحتاجه، ضمن ضوابط التسليم الآمن.</p>
          </div>
          <a href="subjects.html" className="hvr-grow-shadow hvr-icon-wobble-horizontal m-1 rounded-[10px] bg-[#2459DB] p-3 text-[13px] font-bold text-[#FFFFFF] hover:bg-[#1D46AD]">تبادل الكتب والملخصات <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        {/* الانجازات المحققه */}
        <div dir="rtl" className="m-4 flex flex-wrap gap-4 p-2">
          {progressItems.map((item) => (
            <section key={item.label} dir="rtl" className="min-w-[250px] flex-1 flex items-center gap-3 rounded-[15px] bg-white p-2">
              <i data-lucide={item.icon} className={`h-10 w-10 rounded-[10px] px-2 py-1 ${item.iconClass}`}></i>
              <div>
                <strong className="block text-[25px] text-black p-1 m-1">{item.value}</strong>
                <p className="m-1 p-1 text-[11px] text-gray-500">{item.label}</p>
              </div>
            </section>
          ))}
        </div>

        {/* صفحة موادي */}

        {/* المساعد الذكي الخخ */}
        <div className="flex flex-wrap gap-2">
          {nextStepCards.map((card) => (
            <section key={card.href} className={`min-w-[300px] flex-1 flex items-center justify-between rounded-[15px] p-[13px] text-[15px] ${card.className}`}>
              <div>
                <h3 className="block p-[5px] text-[19px] font-bold text-[#936415]">{card.title}</h3>
                <p className="m-[5px] p-[5px] text-[13px] text-[#936415]">{card.description}</p>
              </div>
              <a href={card.href} className="hvr-grow-shadow hvr-icon-wobble-horizontal shrink-0 rounded-[10px] bg-[#2459DB] p-3.5 text-[12px] font-bold text-white hover:bg-[#1D46AD]">{card.linkText} <span className="hvr-icon inline-block">&gt;</span></a>
            </section>
          ))}
        </div>

        <p className="m-5 text-center text-[12px] text-gray-500">الصفحة الرئيسية لموقع مَدارِك اهلا وسهلا</p>
        {/*هاي نهاي محددة الصفحة كاملة*/}
        {/*ما حدا يكتب كود بعد هذا السطر*/}
      </main>
    </>
  );
}

export default Home;
