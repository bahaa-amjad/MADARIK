import { useState } from "react";

// شكل كل تحدي
type Challenge = {
  icon: string;
  name: string;
  description: string;
  goal: string;
  joined: boolean;
};

function Challenges() {
  const [challenges, setChallenges] = useState<Challenge[]>([
    { icon: "✅", name: "الخطوة الأولى", description: "أنجز أول مهمة دراسية في خطتك.", goal: "1/0", joined: false },
    { icon: "🔖", name: "صيّاد المعرفة", description: "احفظ 3 مصادر تعليمية للعودة إليها.", goal: "3/0", joined: false },
    { icon: "🧠", name: "متدرّب نشيط", description: "أجب عن 5 أسئلة من بنك التدريب.", goal: "5/0", joined: false },
    { icon: "⏳", name: "بطل التركيز", description: "سجّل 30 دقيقة دراسة فعلية في وضع التركيز.", goal: "30/0", joined: false },
    { icon: "✨", name: "مستكشف المختبر", description: "جرّب 3 أدوات مختلفة من مختبر مَدارك.", goal: "3/0", joined: false },
    { icon: "🛟", name: "خطوة نحو الفهم", description: "أكمل أول اختبار تشخيصي في مَدارك إنقاذ.", goal: "1/0", joined: false },
  ]);

  
  const [filter, setFilter] = useState("all");

  // انضم للتحدي / الغاء الانضمام
  function toggleJoin(index: number): void {
    const newList = [...challenges];
    const c = newList[index];
    newList[index] = { icon: c.icon, name: c.name, description: c.description, goal: c.goal, joined: !c.joined };
    setChallenges(newList);
  }

  // لون زر الفلتر: الزر المختار لونه أزرق
  function filterClass(name: string): string {
    const classes = "pt-[8px] pb-[8px] pr-[13px] pl-[13px] rounded-[10px] font-bold border border-1 border-[#e8edf6]";
    if (filter === name) {
      return classes + " bg-[#eaf1ff] text-[#2459db]";
    }
    return classes;
  }

  
  const [step1, setStep1] = useState(false);
  const [step2, setStep2] = useState(false);
  const [step3, setStep3] = useState(false);

  
  let doneSteps = 0;
  if (step1) doneSteps++;
  if (step2) doneSteps++;
  if (step3) doneSteps++;

  function showNotAvailable(): void {
    alert("الخدمة غير متاحة حاليا");
  }

  function showAdded(): void {
    alert("تمت الاضافة");
  }

  return (
    <main dir="rtl" className="madarik-page flex flex-col gap-4">
        <header className="mb-1">
          <p className="text-sm font-bold text-[#2459DB]">التعلّم بالممارسة</p>
          <h1 className="mt-1">التحديات</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#52647A]">اختر نشاطًا دراسيًا، وتابع خطواتك وشاراتك المكتسبة.</p>
        </header>
        <div className="challenge-summary flex w-full flex-row flex-wrap gap-4">
            <div className="min-w-[min(100%,280px)] flex-[2] rounded-[13px] bg-white p-4 shadow-md flex flex-row items-center gap-3">
                <div className="h-[50px] w-[50px] bg-[#e8edf6] rounded-[15px] flex items-center justify-center ">
                    <div className="scale-[160%]">🎖️</div>

                </div>
                <div className="flex flex-col gap-2 ">
                    <p className="text-[15px] font-bold ">تحديات يمكن قياسها</p>
                    <p className="text-[#7b899e] text-[12px] "> شاهد مسار الشارات وتقدّمك، واختر نشاطًا دراسيًا يدعم تحديًا واحدًا على الأقل.</p>
                    <p className="text-[#2459db] text-[12px] font-bold ">المكافآت هنا رقمية وتجريبية.</p>

                </div>
            </div>
            <div className="min-w-[145px] flex-1 rounded-[13px] bg-white p-4 shadow-md">
                <div className="flex flex-col items-center justify-center gap-2 ">
                    <p className="font-bold text-[20px]">0</p>
                    <p className="text-[12px] text-[#7b899e]">تحديات انضممت لها</p>
                </div>

            </div>
            <div className="min-w-[145px] flex-1 rounded-[13px] bg-white p-4 shadow-md">
                <div className="flex flex-col items-center justify-center gap-2">
                    <p className="font-bold text-[20px]">0</p>
                    <p className="text-[12px] text-[#7b899e]">شارات مكتسبة</p>
                </div>

            </div>
            <div className="min-w-[145px] flex-1 rounded-[13px] bg-white p-4 shadow-md">
                <div className="flex flex-col items-center justify-center gap-2">
                    <p className="font-bold text-[20px]">6</p>
                    <p className="text-[12px] text-[#7b899e]">تحديات متاحة</p>
                </div>
            </div>

        </div>

        <div className="challenge-workspace flex w-full flex-row items-stretch gap-4 max-lg:flex-col">
            <div className="min-w-0 flex-[1.2] rounded-[13px] bg-white p-4 shadow-md flex flex-col gap-3">
                <section className="compact-disclosure">
                    <h2 className="flex flex-wrap items-center justify-between gap-2 font-bold ">
                        <span>خطوات استخدام الصفحة</span>
                        <span dir="rtl" className="step-counter"><bdi>{doneSteps}</bdi> من <bdi>3</bdi> خطوات</span>
                    </h2>
                    <div className="mt-2 space-y-2">
                        <p className="text-sm text-slate-600">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>
                        <label className="flex cursor-pointer items-center gap-2 rounded-[13px] border border-[#e8edf6] bg-[#f7f9fd] p-3 text-sm">
                            <input type="checkbox" id="sss" checked={step1} onChange={() => setStep1(!step1)} /> انضم لتحدٍ دراسي
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 rounded-[13px] border border-[#e8edf6] bg-[#f7f9fd] p-3 text-sm">
                            <input type="checkbox" id="ssa" checked={step2} onChange={() => setStep2(!step2)} /> أنجز نشاطًا فعليًا يخدم التحدي
                        </label>
                        <label className="flex cursor-pointer items-center gap-2 rounded-[13px] border border-[#e8edf6] bg-[#f7f9fd] p-3 text-sm">
                            <input type="checkbox" id="saa" checked={step3} onChange={() => setStep3(!step3)} /> تحقق من تقدّم الشارات
                        </label>
                    </div>
                </section>

            <div className="flex flex-row gap-2">
                <button className="bg-[#eaf1ff] text-[#2459db] pt-[8px] pb-[8px] pr-[13px] pl-[13px] rounded-[10px] font-bold" onClick={showNotAvailable}>
                    المكافآت
                </button>
                <button className="bg-[#eaf1ff] text-[#2459db] pt-[8px] pb-[8px] pr-[13px] pl-[13px] rounded-[10px] font-bold" onClick={showNotAvailable}>
                    ابدأ الدراسة
                </button>
            </div>

            <hr className=" mt-4 text-[#e8edf6]" />

            <div className="flex flex-col gap-4">
                <div>
                    <p className="font-bold text-[14px]">فلترة التحديات</p>
                </div>
                <div className="flex flex-row gap-2 text-[12px]">
                    <button className={filterClass("all")} onClick={() => setFilter("all")}>الكل </button>
                    <button className={filterClass("joined")} onClick={() => setFilter("joined")}>المنضم اليها</button>
                    <button className={filterClass("available")} onClick={() => setFilter("available")}>المتاحة</button>
                    <button className={filterClass("completed")} onClick={() => setFilter("completed")}>المكتملة</button>
                </div>
            </div>

        </div>

            <section className="compact-disclosure min-w-0 flex-1 rounded-[13px] bg-white p-4 shadow-md">
                <h2 className="font-bold ">هدفي في هذا القسم</h2>
                <div className="mt-2 flex flex-col gap-3">
                    <p className="text-sm text-[#52647a]">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>
                <div className="flex flex-col gap-1">
                    <label htmlFor="saw" className="font-bold h-full w-full text-[12px] text-[#7b899e]">هدفي هذا الاسبوع</label>
                    <input className="bg-[#f7f9fd] p-2 rounded-[13px] border border-1 border-[#e8edf6]" type="text" id="saw" placeholder="اكتب نص" onKeyDown={(e) => { if (e.key === "Enter") showAdded(); }} />
                </div>
                <div className="flex flex-col gap-1">
                    <label htmlFor="saw" className="font-bold h-full w-full text-[12px] text-[#7b899e]">ملاحظاتي</label>
                    <textarea className="bg-[#f7f9fd] p-2 rounded-[13px] border border-1 border-[#e8edf6]" name="ss" id="" placeholder="دون" onKeyDown={(e) => { if (e.key === "Enter") showAdded(); }}></textarea>
                </div>
                <p className="text-sm text-[#52647a]">الملاحظات شخصية وتجريبية؛ لا تظهر للطلاب الآخرين.</p>
                </div>
            </section>
        </div>

        <div className="flex w-full flex-col gap-4">
            <div className="challenge-grid grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
                {challenges.map((challenge, index) => {
                    // المنضم اليها: بنخفي اللي مش منضمين الها
                    if (filter === "joined" && !challenge.joined) {
                        return null;
                    }
                    // المكتملة: لسا ما في ولا وحدة مكتملة
                    if (filter === "completed") {
                        return null;
                    }

                    return (
                        <div key={challenge.name} className="challenge-card h-full min-w-0 bg-white flex gap-3 flex-col p-4 rounded-[13px] shadow-md">
                            <div className="flex flex-row justify-between">
                                <div className="h-[50px] w-[50px] bg-[#e8edf6] rounded-[15px] flex items-center justify-center">
                                    <div className="scale-[160%]">{challenge.icon}</div>

                                </div>
                                <div className="text-[13px] h-fit bg-[#f1f4f8] text-[#8692a7] pr-4 pl-4 rounded-[4px]">
                                    <p>{challenge.joined ? "مشترك" : "لم تشترك بعد"}</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1 h-full">
                                <h4 className="font-bold">{challenge.name}</h4>
                                <h6 className="text-[12px] text-[#7b899e]">{challenge.description}</h6>
                            </div>
                            <div className="flex flex-row justify-between">
                                <div>
                                    <p dir="rtl" className="text-sm text-[#52647a]"><bdi>0</bdi> من <bdi>{challenge.goal.split("/")[0]}</bdi></p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-[14px]">0%</h4>
                                </div>

                            </div>
                            <div>
                                <div className="h-[8px] bg-[#e8edf7] rounded-[99px] overflow-hidden">
                                    <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
                                </div>
                            </div>
                            <div className="flex flex-row justify-between">
                                <div>
                                    <h4 className="text-[12px] text-[#8692a7]">اضغط للانضمام</h4>
                                </div>
                                <div>
                                    <button className="px-4 bg-[#eaf1ff] text-[#2459db] font-bold py-2 text-[14px] rounded-[7px]" onClick={() => toggleJoin(index)}>
                                        {challenge.joined ? "الغاء الانضمام" : "انضم للتحدي"}
                                    </button>
                                </div>
                            </div>

                        </div>
                    );
                })}
            </div>

            </div>
    </main>
  );
}

export default Challenges;
