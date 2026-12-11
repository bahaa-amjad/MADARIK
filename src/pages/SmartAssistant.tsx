import assistantImg from "../../image/Untitled-9.png";

function SmartAssistant() {
  // لما يكبس ارسال
  function handleSend(): void {
    alert("الخدمة غير متاحة حاليا");
  }

  return (
    <main dir="rtl" className="madarik-page">
        <header className="mb-5">
          <p className="text-sm font-bold text-[#2459DB]">مساعد التعلّم</p>
          <h1 className="mt-1">المساعد الذكي</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#52647A]">اسأل عن موضوع دراسي واستكشف أمثلة الشرح المتاحة.</p>
        </header>
        <div className="flex flex-row justify-between gap-6 max-sm:flex-col max-md:flex-col max-lg:flex-col">
            <div className="w-[65%] bg-white  flex flex-col p-4 gap-4 shadow-md rounded-[13px] max-sm:ml-4 max-lg:w-full">
                <div className="w-full bg-white h-full flex flex-row ">
                    <div className="h-full w-full flex flex-row flex-1 gap-2">
                        <img src={assistantImg} alt="Ai-ASSITANT" className="rounded-[13px]" />
                        <div className="flex flex-col ">
                            <h4 className="font-bold text-[14px]">مساعد مَدارك • الرياضيات</h4>
                            <h4 className="text-[#7b899e] text-[12px]">جاهز لشرح المفاهيم ومراجعة أخطائك</h4>
                        </div>
                    </div>
                    <div>
                        <span className="h-full w-full flex-1 rounded-[9px] bg-[#ffbfbf] text-[#920b0b] font-bold pr-2 pl-2 pt-1 pb-1 text-[12px]">غير متاح حاليا !</span>
                    </div>

                </div>

                <hr className=" w-full h-full text-[#e8edf6]" />

                <div className="flex flex-col gap-4">
                    <span className="text-[#7b899e] text-[12px]">مثال : </span>
                    <div>
                        <p className="mt-1 p-4 bg-[#eef4ff] w-[70%] h-full rounded-[13px] text-[#2852a2] text-base leading-relaxed">مش فاهم ليش مشتقة <bdi dir="ltr">x² + 3x</bdi> بتطلع <bdi dir="ltr">2x + 3</bdi>؟</p>
                    </div>

                    <div className="h-full w-[70%] self-end bg-[#f4f6fa] p-4 rounded-[13px] text-[13px] flex flex-col mb-16 gap-2">
                        <p className="text-[#2459db] font-bold">مساعد مَدارك ✨</p>
                        <p>تمام، نشتق كل حد بشكل منفصل:</p>
                        <p className="text-base leading-relaxed">مشتقة <bdi dir="ltr">x²</bdi> هي <bdi dir="ltr">2x</bdi>، ومشتقة <bdi dir="ltr">3x</bdi> هي <bdi dir="ltr">3</bdi>.</p>
                        <div className="bg-white w-full flex flex-row justify-center p-4 border border-1 border-[#dce4f0]">
                            <p dir="ltr" className="text-[#193c7a] font-bold text-xl"><bdi>f′(x) = 2x + 3</bdi></p>
                        </div>
                        <p>بدك نجرب سؤال مشابه مع بعض؟</p>
                    </div>
                </div>

                <hr className=" w-full h-full text-[#e8edf6]" />

                <div className="h-full w-full flex flex-row gap-2">
                    <div className="w-[90%] bg-[#f7f9fd] p-3 h-full rounded-[10px] border border-1 border-[#e8edf6]">
                        <input type="text" className="w-full h-full focus:outline-hidden" placeholder="اكتب سؤال" />
                    </div>
                    <div className="w-[10%] min-w-[70px] bg-[#2459db] rounded-[10px] shadow-md flex justify-center">
                        <div className="w-[10%] bg-[#2459db] rounded-[10px] shadow-md flex justify-center">
                            <button className="text-[white] self-center w-[10%] bg-[#2459db] rounded-[10px] shadow-md flex justify-center" type="button" onClick={handleSend}>ارسال</button>
                        </div>
                    </div>
                </div>

            </div>

            <div className="w-[35%] flex flex-col gap-6 max-sm:ml-4 max-lg:w-full">

                <div className="bg-white p-4 flex flex-col gap-4 rounded-[13px] shadow-md pb-32">
                    <div>
                         <h2 className="font-bold text-[15px]">ماذا يمكن ان اسأله؟</h2>
                    </div>
                <div className="p-4 bg-[#f4f7fd] rounded-[13px] font-bold border border-[#e8edf6] text-[14px]">
                    <h4>✦ اشرح لي بمثال</h4>
                 </div>
                <div className="p-4 bg-[#f4f7fd] rounded-[13px] font-bold border border-[#e8edf6] text-[14px]">
                    <h4>✦ لماذا إجابتي خاطئة؟</h4>
                 </div>
                <div className="p-4 bg-[#f4f7fd] rounded-[13px] font-bold border border-[#e8edf6] text-[14px]">
                    <h4>✦ اختبرني الآن</h4>
                 </div>

                </div>

                <div className="flex-1 bg-[#e7fbf7] p-4 flex flex-col gap-4 rounded-[13px] shadow-md">
                     <h2 className="font-bold text-[15px] text-[#087c6b]">خصوصية المساعد</h2>
                        <p className="text-[#508d84] text-[13px]">في النسخة المقترحة يستند إلى محتوى المادة المحدد، وليس إلى صفحات عشوائية. هذه محادثة توضيحية وليست خدمة AI حقيقية.</p>
                 </div>

            </div>
        </div>

    </main>
  );
}

export default SmartAssistant;
