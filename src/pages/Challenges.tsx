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
    <main className="mt-40 mr-10 ml-10 flex flex-col gap-4 pb-6 max-sm:mt-40  max-sm:mr-2 max-md:ml-2 max-md:mr-4 max-lg:ml-4 max-lg:mr-4">
        <div className="flex flex-row gap-4 h-full w-full max-sm:flex-col max-md:flex-col max-lg:flex-col max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
            <div className="w-[50%] bg-white p-4 flex flex-row gap-2 rounded-[13px] shadow-md max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px] ">
                <div className="h-[50px] w-[50px] bg-[#e8edf6] rounded-[15px] flex items-center justify-center ">
                    <div className="scale-[160%]">🎖️</div>

                </div>
                <div className="flex flex-col gap-2 ">
                    <p className="text-[15px] font-bold ">تحديات يمكن قياسها</p>
                    <p className="text-[#7b899e] text-[11px] "> شاهد مسار الشارات وتقدّمك، واختر نشاطًا دراسيًا يدعم تحديًا واحدًا على الأقل.</p>
                    <p className="text-[#2459db] text-[12px] font-bold ">المكافآت هنا رقمية وتجريبية.</p>

                </div>
            </div>
            <div className="w-[16.6%] bg-white p-8 rounded-[13px] shadow-md max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
                <div className="flex flex-col items-center justify-center gap-2 ">
                    <p className="font-bold text-[20px]">0</p>
                    <p className="text-[12px] text-[#7b899e]">تحديات انضممت لها</p>
                </div>

            </div>
            <div className="w-[16.6%] bg-white p-8 rounded-[13px] shadow-md max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
                <div className="flex flex-col items-center justify-center gap-2">
                    <p className="font-bold text-[20px]">0</p>
                    <p className="text-[12px] text-[#7b899e]">شارات مكتسبة</p>
                </div>

            </div>
            <div className="w-[16.6%] bg-white p-8 rounded-[13px] shadow-md max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
                <div className="flex flex-col items-center justify-center gap-2">
                    <p className="font-bold text-[20px]">6</p>
                    <p className="text-[12px] text-[#7b899e]">تحديات متاحة</p>
                </div>
            </div>

        </div>

        <div className="flex flex-row gap-4 h-full w-full max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
            <div className="w-[60%] bg-white h-full rounded-[13px] shadow-md p-4 flex flex-col gap-2">
                <div className="flex flex-row gap justify-between">
                    <div className="flex flex-col gap-4 h-full w-full ">
                        <p className="font-bold">خطوات استخدام الصفحة</p>
                        <p className="text-[#7b899e] text-[12px]">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>
                    </div>
                    <div className=" ">
                        <p className="text-[13px] w-16 bg-[#f1f4f8] text-[#8692a7]  pr-4 pl-4 rounded-[7px]">{doneSteps} / 3 خطوة</p>
                    </div>
                </div>
            <div>

            </div>
                <div className="bg-[#f7f9fd] p-3 border border-1 border-[#e8edf6] rounded-[13px] flex flex-row gap-2">
                    <input type="checkbox" id="sss" checked={step1} onChange={() => setStep1(!step1)} />
                    <label htmlFor="sss" className={step1 ? "text-[13px] line-through" : "text-[13px]"}>انضم لتحدٍ دراسي</label>
                </div>
                <div className="bg-[#f7f9fd] p-3 border border-1 border-[#e8edf6] rounded-[13px] flex flex-row gap-2">
                    <input type="checkbox" id="ssa" checked={step2} onChange={() => setStep2(!step2)} />
                    <label htmlFor="ssa" className={step2 ? "text-[13px] line-through" : "text-[13px]"}>أنجز نشاطًا فعليًا يخدم التحدي</label>
                </div>
                <div className="bg-[#f7f9fd] p-3 border border-1 border-[#e8edf6] rounded-[13px] flex flex-row gap-2">
                    <input type="checkbox" id="saa" checked={step3} onChange={() => setStep3(!step3)} />
                    <label htmlFor="saa" className={step3 ? "text-[13px] line-through" : "text-[13px]"}>تحقق من تقدّم الشارات</label>
                </div>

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

            <div className="w-[50%] bg-white h-full rounded-[13px] pb-[137px] shadow-md p-4 flex flex-col gap-4 max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
                <div>
                    <h4 className="font-bold h-full w-full text-[12px]">هدفي في هذا القسم</h4>
                </div>
                <div>
                    <h6 className="font-bold h-full w-full text-[10px] text-[#7b899e]">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</h6>
                </div>
                <div className="flex flex-col gap-1">
                    <label htmlFor="saw" className="font-bold h-full w-full text-[10px] text-[#7b899e]">هدفي هذا الاسبوع</label>
                    <input className="bg-[#f7f9fd] p-2 rounded-[13px] border border-1 border-[#e8edf6]" type="text" id="saw" placeholder="اكتب نص" onKeyDown={(e) => { if (e.key === "Enter") showAdded(); }} />
                </div>
                <div className="flex flex-col gap-1">
                    <label htmlFor="saw" className="font-bold h-full w-full text-[10px] text-[#7b899e]">ملاحظاتي</label>
                    <textarea className="bg-[#f7f9fd] p-2 rounded-[13px] border border-1 border-[#e8edf6]" name="ss" id="" placeholder="دون" onKeyDown={(e) => { if (e.key === "Enter") showAdded(); }}></textarea>
                </div>
                <div>
                    <p className="font-bold h-full w-full text-[10px] text-[#7b899e]">الملاحظات شخصية وتجريبية؛ لا تظهر للطلاب الآخرين.</p>
                </div>

            </div>
        </div>

        <div className="flex flex-col gap-4 max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]" >
            <div className="grid grid-cols-2 gap-4">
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
                        <div key={challenge.name} className="h-full bg-white flex gap-4 flex-col p-4 rounded-[13px] shadow-md">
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
                                    <p className="text-[12px] text-[#8692a7]">{challenge.goal}</p>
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
