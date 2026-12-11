import { useEffect, useRef } from "react";
import { useChecklist } from "../hooks/useChecklist";

const usageSteps = [
  "سجّل إجابة من أسئلة المادة",
  "أكمل نشاطًا أو مهمة دراسية",
  "راجع أين تحتاج تدريبًا إضافيًا",
];

const summaryMetrics = [
  { value: "0", label: "محاولة إجابة" },
  { value: "0%", label: "دقة الإجابات" },
  { value: "0", label: "دقيقة دراسة" },
];

const achievementMetrics = [
  { icon: "chart-pie", value: "0/0", label: "مهام مكتملة / الإجمالي", iconClass: "bg-[#EAF1FF] text-[#2459DB]" },
  { icon: "clock", value: "0", label: "إجابات مسجلة", iconClass: "bg-[#FFF8E3] text-[#FFC417]" },
  { icon: "star", value: "—", label: "دقة الإجابات", iconClass: "bg-[#E4FFC7] text-[#84FF00]" },
  { icon: "flame", value: "0", label: "دقيقة تركيز مسجلة", iconClass: "bg-[#FFD1D1] text-[#FF0000]" },
];

const subjects = [
  { name: "رياضيات", ariaLabel: "تقدم الرياضيات" },
  { name: "فيزياء", ariaLabel: "تقدم الفيزياء" },
  { name: "كيمياء", ariaLabel: "تقدم الكيمياء" },
  { name: "العلوم الحياتية", ariaLabel: "تقدم العلوم الحياتية" },
  { name: "اللغة العربية", ariaLabel: "تقدم اللغة العربية" },
  { name: "اللغة الإنجليزية", ariaLabel: "تقدم اللغة الإنجليزية" },
  { name: "التربية الإسلامية", ariaLabel: "تقدم التربية الإسلامية" },
  { name: "تكنولوجيا المعلومات", ariaLabel: "تقدم تكنولوجيا المعلومات" },
];

const activityItems = [
  { icon: "✅", label: "مهام أُنجزت", value: "0 من 0", iconClass: "bg-[#E4FFC7]" },
  { icon: "🔖", label: "مصادر محفوظة", value: "0 عنصر", iconClass: "bg-red-100" },
  { icon: "⏳", label: "جلسات تركيز", value: "0 جلسة · 0 دقيقة", iconClass: "bg-amber-100" },
];

const labMetrics = [
  { value: "0 من 7", label: "أدوات تمت تجربتها" },
  { value: "0", label: "تجارب محفوظة" },
  { value: "0", label: "أسئلة أنشأتها" },
];

const labActivities = [
  { icon: "🐞", label: "اصطد الخطأ" },
  { icon: "🎓", label: "أنت الأستاذ" },
  { icon: "🎯", label: "رادار اليقين" },
  { icon: "🧭", label: "مسار القرار" },
];

function LevelAnalysis() {
  const page = useRef(null);
  const { completedSteps, completedCount, setStepCompleted } =
    useChecklist(usageSteps.length);

  useEffect(() => {
    window.lucide?.createIcons({ root: page.current });
  }, []);

  return (
    <>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/hover.css/2.3.1/css/hover-min.css" />
      <main ref={page} dir="rtl" className="madarik-page">
        <header className="mb-5">
          <p className="text-sm font-bold text-[#2459DB]">متابعة التقدّم</p>
          <h1 className="mt-1">تحليل المستوى</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#52647A]">افهم ما أنجزته وما تتقنه بالاعتماد على محاولاتك الفعلية.</p>
        </header>
        <div dir="rtl" className="m-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          <section className="flex items-center gap-2 rounded-[15px] bg-white bg-[linear-gradient(#EAF1FF,#FFFFFF)] p-3 sm:col-span-3 lg:col-span-2">
            <p className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[white] px-2 py-1 text-[#FF0000]">📈</p>
            <div>
              <strong className="m-1 block p-1 text-[17px]">اقرأ تقدمك بدل تخمينه</strong>
              <p className="m-1 p-1 text-[12px] text-gray-500">قارن ما أنجزته بما أتقنته من الأسئلة. عدم وجود محاولات لا يعني أن المستوى ضعيف.</p>
              <strong className="m-1 p-1 text-[12px] text-[#2459DB]">لا تُحسب النسب إلا من محاولاتك الفعلية.</strong>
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
                  <span dir="rtl" className="step-counter"><bdi>{completedCount}</bdi> من <bdi>{usageSteps.length}</bdi> خطوات</span>
                </h2>
                <div className="mt-2">
                  <p className="mb-2 text-sm text-gray-600">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>
                  {usageSteps.map((step, index) => (
                    <label key={step} className="mb-2 flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#EAF1FF] p-2">
                      <input type="checkbox" checked={completedSteps[index]} onChange={(event) => setStepCompleted(index, event.currentTarget.checked)} className="peer" />
                      <span className="text-sm text-black peer-checked:line-through peer-checked:text-gray-400">{step}</span>
                    </label>
                  ))}
                </div>
              </section>
            </div>

            <div className="flex">
              <a className="hvr-grow-shadow hvr-icon-wobble-horizontal m-3 block rounded-[10px] bg-[#2459DB] p-3 text-[12px] font-bold text-white hover:bg-[#1D46AD]" href="/subjects.html">حل سؤال <span className="hvr-icon inline-block">&gt;</span></a>
              <a className="hvr-grow-shadow hvr-icon-wobble-horizontal m-3 block rounded-[10px] bg-[#2459DB] p-3 text-[12px] font-bold text-white hover:bg-[#1D46AD]" href="/my-study-plan.html">خطة التحسن <span className="hvr-icon inline-block">&gt;</span></a>
            </div>
            <hr className="my-2 border-gray-300" />
            <div>
              <h3 className="m-2 p-1 text-[14px] font-bold">توزيع الإجابات حسب المادة</h3>
              <p className="m-2 mt-1 text-[12px] text-gray-600">لا توجد إجابات بعد. ابدأ أول سؤال من صفحة المادة.</p>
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
              <input id="goal" type="text" placeholder="مثال : أراجع 3 مواد" className="w-full rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-2 text-[12px] text-black p-1" />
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

        {/* الانجازات المحققه */}
        <div dir="rtl" className="m-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievementMetrics.map((metric) => (
            <section key={metric.label} className="flex items-center gap-3 rounded-[15px] border border-gray-200 bg-white p-4">
              <i data-lucide={metric.icon} className={`h-10 w-10 shrink-0 rounded-[10px] px-2 py-1 ${metric.iconClass}`}></i>
              <div>
                <strong className="block text-[25px] leading-tight text-black">{metric.value}</strong>
                <p className="mt-1 text-[12px] text-gray-500">{metric.label}</p>
              </div>
            </section>
          ))}
        </div>

        {/* الأداء والنشاط */}
        <div dir="rtl" className="m-4 grid grid-cols-1 items-start gap-5 md:grid-cols-3">
          {/* الأداء حسب المادة */}
          <section className="rounded-[15px] border border-gray-200 bg-white p-5 md:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <strong>الأداء حسب المادة</strong>
              <span className="rounded-[7px] bg-gray-100 px-3 py-1 text-[12px] font-bold text-gray-600">نشاطك الفعلي</span>
            </div>

            <div className="space-y-4">
              {subjects.map((subject) => (
                <div key={subject.name}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <strong className="text-[12px]">{subject.name}</strong>
                    <span className="text-[12px] text-gray-500">0% · لا توجد إجابات بعد · 0 مهمة</span>
                  </div>
                  <div role="progressbar" aria-label={subject.ariaLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                    <div className="h-full rounded-full bg-[#2459DB]" style={{ width: "0%" }}></div>
                  </div>
                </div>
              ))}
            </div>

            <hr className="my-4 border-gray-200" />
            <p className="text-[13px] text-gray-500">يُحسب معدل الإجابات من الأسئلة التي أرسلتها فقط، ولا يعكس تقديرك المدرسي أو تحصيلك النهائي.</p>
          </section>

          <div className="flex flex-col gap-5">
            {/* توزيع النشاط */}
            <section className="rounded-[15px] border border-gray-200 bg-white p-5">
              <strong className="mb-4 block">توزيع النشاط</strong>

              {activityItems.map((item, index) => (
                <div key={item.label}>
                  {index > 0 && <hr className="my-4 border-gray-200" />}
                  <div className="flex items-center gap-3">
                    <p className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${item.iconClass}`}>{item.icon}</p>
                    <div>
                      <strong className="block text-[12px]">{item.label}</strong>
                      <span className="text-[12px] text-gray-600">{item.value}</span>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            {/* اقتراح المتابعة */}
            <section className="flex flex-col rounded-[15px] border border-emerald-200 bg-[#E6F8EF] p-5">
              <strong className="mb-1 text-emerald-700">اقتراح المتابعة</strong>
              <p className="mb-4 text-[12px] text-gray-500">ابدأ بحل سؤال تدريبي من إحدى المواد لتظهر دقة إجاباتك هنا.</p>
              <a className="hvr-grow-shadow hvr-icon-wobble-horizontal inline-flex items-center gap-2 self-end rounded-[10px] bg-[#2459DB] px-4 py-2.5 text-[12px] font-bold text-white hover:bg-[#1D46AD]" href="/subjects.html">افتح موادي <span className="hvr-icon inline-block">&gt;</span></a>
            </section>
          </div>
        </div>

        {/* المربع الاخير بالصفحة */}
        <section className="m-4 flex min-w-[280px] flex-[2] flex-col gap-2 rounded-[15px] bg-[white] p-3">
          <div className="w-full">
            <div className="flex items-center gap-2">
              <strong className="m-1 block p-1 text-[14px]">آخر الإجابات التي سجلتها</strong>
            </div>

            <div className="m-2 flex flex-col items-center justify-center gap-2 rounded-[10px] border border-gray-200 bg-[#EAF1FF] p-6">
              <strong className="items-center text-[16px]">لا توجد نتائج مسجلة بعد</strong>
              <p className="items-center text-[12px] text-gray-500">أكمل سؤالاً من بنك أسئلة الرياضيات ليظهر هنا.</p>
            </div>
          </div>
        </section>

        {/* تقدمي في مختبر مَدارك */}
        <section className="m-4 flex flex-col gap-3 rounded-[15px] border border-gray-200 bg-white p-4">
          <div className="m-1 mb-5 flex items-center justify-between">
            <strong className="text-[16px]">تقدمي في مختبر مَدارك</strong>
            <a href="/madarik-lab.html"><span className="text-[14px] font-bold text-[#2459DB]">افتح المختبر ←</span></a>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {labMetrics.map((metric) => (
              <div key={metric.label} className="m-1 grid gap-4 rounded-[10px] bg-gray-100 p-4">
                <h3 className="text-xl font-bold text-[#2459DB]">{metric.label === "أدوات تمت تجربتها" ? <><bdi>0</bdi> من <bdi>7</bdi></> : <bdi dir="ltr">{metric.value}</bdi>}</h3>
                <span className="text-[12px] text-gray-500">{metric.label}</span>
              </div>
            ))}
          </div>

          {labActivities.map((activity) => (
            <a key={activity.label} href="/madarik-lab.html" className="m-1 flex items-center justify-between gap-4 rounded-[10px] border border-gray-200 bg-white p-4">
              <h3 className="text-[12px] text-black">{activity.icon} {activity.label}</h3>
              <span className="text-[12px] text-gray-500">0 تجربة</span>
            </a>
          ))}

          <p className="text-[12px] text-gray-500">نتائج المختبر منفصلة عن دقة الامتحانات الرسمية داخل تحليل المستوى؛ بعض الأدوات تقيس المشاركة لا صحة الإجابة.</p>
        </section>

        {/* 🛟 مَدارك إنقاذ — الفجوات الأساسية */}
        <section className="m-4 flex flex-col gap-3 rounded-[10px] border border-gray-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold">🛟 مَدارك إنقاذ — الفجوات الأساسية</h3>
            <a href={import.meta.env.BASE_URL + "react/madarik-aniqadh"}><span className="text-[14px] font-bold text-[#2459DB]">افتح إنقاذ ←</span></a>
          </div>
          <p className="text-[12px] text-gray-500">ابدأ تشخيصًا قصيرًا لتحصل على تصور أولي للفجوات التي قد تعيقك عن فهم الدروس الحالية.</p>
          <a href={import.meta.env.BASE_URL + "react/madarik-aniqadh"} className="hvr-grow-shadow hvr-icon-wobble-horizontal inline-flex self-start items-center rounded-[10px] bg-[#EAF1FF] p-2 px-3 text-[12px] font-bold text-[#2459DB]">ابدأ التشخيص <span className="hvr-icon inline-block">&gt;</span></a>
        </section>

        <p className="m-5 text-center text-[12px] text-gray-500">الصفحة الخاصة بنتائج تحليل المستوى في موقع مَدارِك</p>
      </main>
    </>
  );
}

export default LevelAnalysis;
