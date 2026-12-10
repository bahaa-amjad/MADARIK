import { useState } from "react";

const panelClasses = "rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm";
const buttonClasses = "rounded-lg bg-[#2459DB] px-3 py-2 text-sm font-medium text-white hover:bg-[#1D46AD]";
const infoButtonClasses = "rounded-lg bg-[#EAF1FF] px-3 py-2 text-sm font-medium text-[#2459DB] hover:text-[#1D46AD]";

export default function DevelopmentRoadmap() {
  const [featureName, setFeatureName] = useState("");
  const [features, setFeatures] = useState([
    { name: "غرف دراسة جماعية", votes: 86, description: "غرف للطلاب لمراجعة الدروس وحلّ التمارين مع بعض." },
    { name: "مؤقت بومودورو", votes: 72, description: "تقسيم وقت الدراسة إلى جلسات تركيز وبينها استراحات قصيرة." },
    { name: "الدراسة دون اتصال", votes: 61, description: "حفظ المواد المختارة لقراءتها عند انقطاع الإنترنت." },
    { name: "مسابقات بين الطلاب", votes: 45, description: "تحديات قصيرة لمراجعة المادة بأسئلة متنوعة." },
    { name: "تذكير بمواعيد الامتحانات", votes: 0, description: "تنبيه قبل موعد الامتحان لمساعدة الطالب على ترتيب مراجعته." },
    { name: "بطاقات مراجعة سريعة", votes: 0, description: "بطاقات سؤال وجواب لمراجعة التعاريف والقوانين." },
    { name: "تتبّع تقدّم الدراسة", votes: 0, description: "ملخص يبيّن الدروس اللي خلصت واللي لسه عليك." },
    { name: "قائمة للأسئلة الصعبة", votes: 0, description: "مكان تحفظ فيه الأسئلة اللي بدك ترجع تحلّها." },
  ]);

  const totalVotes = features.reduce((total, feature) => total + feature.votes, 0);

  function vote(index) {
    const updatedFeatures = [...features];
    const feature = features[index];
    updatedFeatures[index] = { ...feature, votes: feature.votes + 1 };
    setFeatures(updatedFeatures);
  }

  function addFeature(e) {
    e.preventDefault();
    const name = featureName.trim();
    if (name === "") {
      return;
    }
    setFeatures([...features, { name, votes: 0 }]);
    setFeatureName("");
  }

  function showComingSoon() {
    window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً 😂");
  }

  return (
    <main className="min-h-screen w-full bg-[#E8EDF6] px-4 pb-8 pt-20 text-[#1E293B] md:px-6 md:pt-40 lg:px-8 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#2459DB]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-[#142847]">خارطة تطوير مدارك</h1>
        <button type="button" onClick={showComingSoon} className={infoButtonClasses}>
          كيف أصوّت؟
        </button>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "ميزات أُطلقت", count: 12, id: "released-count" },
          { label: "قيد التطوير", count: 4, id: "development-count" },
          { label: "المقترحات", count: features.length, id: "proposal-count" },
          { label: "إجمالي الأصوات", count: totalVotes, id: "vote-count" },
        ].map(({ label, count, id }) => (
          <div key={id} className={panelClasses}>
            <p className="text-sm text-[#52647A]">{label}</p>
            <p id={id} className="mt-1 text-2xl font-bold text-[#142847]">{count}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <section className={panelClasses + " min-w-0 lg:col-span-2"}>
          <h2 className="mb-3 text-lg font-bold text-[#142847]">الميزات المقترحة</h2>
          <p className="mb-3 text-sm text-[#52647A]">أمثلة على أفكار ممكن تتطوّر مستقبلاً. اختَر الفكرة اللي بتفيدك وصوّت إلها.</p>
          <div id="features" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => (
              <article key={index} className="flex flex-col gap-3 rounded-lg border border-[#D2DCEA] p-3">
                <div>
                  <h3 className="break-words font-bold text-[#142847]">{feature.name}</h3>
                  {feature.description && <p className="mt-1 text-sm text-[#52647A]">{feature.description}</p>}
                  <p className="mt-2 text-sm font-medium text-[#2459DB]">عدد الأصوات: {feature.votes}</p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <button type="button" onClick={() => vote(index)} className={buttonClasses}>
                    صوّت لهذه الميزة
                  </button>
                  <button type="button" onClick={showComingSoon} className={infoButtonClasses}>
                    عرض التفاصيل
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="grid gap-4">
          <form onSubmit={addFeature} className={panelClasses}>
            <h2 className="mb-3 text-lg font-bold text-[#142847]">اقترح ميزة جديدة</h2>
            <label htmlFor="feature-name" className="mb-1 block text-sm">اسم الميزة</label>
            <input
              className="mb-3 w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 placeholder:text-[#52647A]"
              id="feature-name"
              placeholder="مثال: تذكير قبل الامتحان"
              value={featureName}
              onChange={(e) => setFeatureName(e.target.value)}
              required
            />
            <button type="submit" className={buttonClasses + " w-full"}>إضافة الميزة</button>
          </form>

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
        </div>
      </div>
    </main>
  );
}
