import mathImg from "../../image/Untitled-1.png";
import physicsImg from "../../image/Untitled-2.png";
import chemistryImg from "../../image/Untitled-3.png";
import biologyImg from "../../image/Untitled-4.png";
import arabicImg from "../../image/Untitled-5.png";
import englishImg from "../../image/Untitled-6.png";
import islamicImg from "../../image/Untitled-7.png";
import techImg from "../../image/Untitled-8.png";
import { useState } from "react";

// شكل كل مادة
type Subject = {
  name: string;
  image: string;
  pinned: boolean;
};

function Subjects() {
  // المواد اللي ظاهرة بالصفحة
  const [subjects, setSubjects] = useState<Subject[]>([
    { name: "رياضيات", image: mathImg, pinned: false },
    { name: "الفيزياء", image: physicsImg, pinned: false },
    { name: "كيمياء", image: chemistryImg, pinned: false },
    { name: "احياء", image: biologyImg, pinned: false },
    { name: "العربية", image: arabicImg, pinned: false },
    { name: "الانجليزية", image: englishImg, pinned: false },
    { name: "التربية الاسلامية", image: islamicImg, pinned: false },
    { name: "تكنولجيا", image: techImg, pinned: false },
  ]);

  // المواد اللي كبسنا عليها اخفاء
  const [hiddenSubjects, setHiddenSubjects] = useState<Subject[]>([]);

  function showNotAvailable(): void {
    alert("الخدمة غير متاحة حاليا");
  }

  // تثبيت: بنطلع المادة أول وحدة، واذا كانت مثبتة بنلغي التثبيت
  function pinSubject(index: number): void {
    const newList = [...subjects];
    const subject = newList[index];

    // اذا مثبتة: بنلغي التثبيت وبتضل بمكانها
    if (subject.pinned) {
      newList[index] = { name: subject.name, image: subject.image, pinned: false };
      setSubjects(newList);
      return;
    }

    // اذا مش مثبتة: بنشيلها من مكانها وبنحطها أول وحدة
    newList.splice(index, 1);
    newList.unshift({ name: subject.name, image: subject.image, pinned: true });
    setSubjects(newList);
  }

  // سهم فوق: بنبدل المادة مع اللي قبلها
  function moveUp(index: number): void {
    if (index === 0) {
      return;
    }
    const newList = [...subjects];
    const temp = newList[index - 1];
    newList[index - 1] = newList[index];
    newList[index] = temp;
    setSubjects(newList);
  }

  // سهم تحت: بنبدل المادة مع اللي بعدها
  function moveDown(index: number): void {
    if (index === subjects.length - 1) {
      return;
    }
    const newList = [...subjects];
    const temp = newList[index + 1];
    newList[index + 1] = newList[index];
    newList[index] = temp;
    setSubjects(newList);
  }

  // اخفاء: بنشيل المادة من القائمة وبنحطها بالمخفية
  function hideSubject(index: number): void {
    const newList = [...subjects];
    const subject = newList[index];
    newList.splice(index, 1);
    setSubjects(newList);
    setHiddenSubjects([...hiddenSubjects, subject]);
  }

  // اظهار المخفية: بنرجع المواد المخفية لآخر القائمة
  function showHidden(): void {
    setSubjects([...subjects, ...hiddenSubjects]);
    setHiddenSubjects([]);
  }

  return (
    <main className="mt-40 mr-10 ml-10 max-sm:mt-40  max-sm:ml-4 max-sm:mr-4 max-md:ml-4 max-md:mr-4 max-lg:ml-4 max-lg:mr-4">
      <div className="flex flex-col">
        <div className="bg-[white] shadow-md rounded-[13px] w-full h-full flex max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
          <div className="flex flex-row justify-between items-center p-4 w-full max-sm:flex-col flex-col">

              <p className="block  text-xs relative">
                <strong> 📚 مواد الصف الثاني عشر — الفرع العلمي الفلسطيني:</strong> ٨ مباحث وفق قائمة كتب وزارة التربية. اختر مادة التربية الدينية المناسبة لك.
              </p>

              <select name="subjects-k" id="subjects-k" className="bg-[#e8edf6] relative w-30 h-10 shadow-md text-xs text-center rounded-md">
                <option value="1">التربية الاسلامية</option>
                <option value="2">..</option>
                <option value="3">.</option>
                <option value="4">.</option>
                <option value="5">.</option>
                <option value="6">.</option>
                <option value="7">.</option>
               <option value="8">.</option>
              </select>

          </div>
        </div>
      </div>

      <div className="w-full mt-4 flex flex-row justify-between gap-4 h-full max-sm:w-[560px] max-md:ml-4 max-md:w-[720px] max-lg:w-[960px] ">
        <div className="bg-[white] w-[25%]  rounded-[13px] shadow-md pb-4">
          <div className="flex flex-col pr-4 pt-4">
            <div>
              <h2 className="w-full text-[25px] font-bold text-[#2459db]">
                8
              </h2>
            </div>
            <div className=" text-[12px] text-[#7b899e]">
             <p>مواد دراسية</p>
            </div>
          </div>
        </div>
        <div className="bg-[white] w-[25%] rounded-[13px] shadow-md">
          <div className="flex flex-col pr-4 pt-4">
            <div>
              <h2 className="w-full text-[25px] font-bold text-[#2459db]">
                0/72
              </h2>
            </div>
            <div className="w-full text-[12px] text-[#7b899e]">
             <p>مدروس منجزة</p>
            </div>
          </div>
        </div>
        <div className="bg-[white] w-[25%] rounded-[13px] shadow-md">
          <div className="flex flex-col pr-4 pt-4">
            <div>
              <h2 className="w-full text-[25px] font-bold text-[#2459db]">
                0
              </h2>
            </div>
            <div className=" text-[12px] text-[#7b899e]">
             <p>وحدات للمراجعة</p>
            </div>
          </div>
        </div>
        <div className="bg-[white] w-[25%] rounded-[13px] shadow-md">
          <div className="flex flex-col pr-4 pt-4">
            <div>
              <h2 className=" text-[25px] font-bold text-[#2459db]">
                0
              </h2>
            </div>
            <div className=" text-[12px] text-[#7b899e]">
             <p>
              امتحانات قادمة

             </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f7f9fd] shadow-md rounded-[13px] h-[95px] flex flex-row justify-between items-center p-4 w-full mt-4 max-sm:w-[560px] max-sm:w-[560px]:ml-4 max-md:w-[720px] max-lg:w-[960px]">
        <div  className="w-full flex-col justify-center p-4">
          <div>
            <p className="text-[11px] font-bold text-[#2459db]">أكمل من حيث توقفت</p>
          </div>
          <div>
            <p className="text-[15px] font-bold ">________________________ </p>
          </div>
          <div>
            <p className="text-[12px] font-bold text-[#7b899e]">آخر درس فتحته داخل صفحة المادة.</p>
          </div>
        </div>

        <div className="relative">
            <button className="bg-[#2459db] w-[120px] h-10 rounded-[13px] shadow-md text-[white] font-medium text-[12px] te" onClick={showNotAvailable}>تابع الدرس &gt;</button>
        </div>
      </div>

      <div className="w-full mt-4 h-full flex flex-row justify-between gap-4 h-[90px] max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
        <div className="bg-[white] w-[50%] rounded-[13px] shadow-md flex flex-row justify-between  p-4">
          <div className="flex flex-col justify-around">
            <h3 className="font-bold">📅 أقرب الامتحانات</h3>
            <p className="mt-4 text-[12px] h-full text-[#7b899e]">لا توجد مواعيد بعد. أضف موعدًا لكل مادة من زر «الهدف والامتحان».</p>
          </div>
          <div>
           <span className="text-[12px] block bg-[#f1f4f8] w-[130px] h-[30px] text-center font-bold text-[#8692a7] rounded-[7px] p-1">من المواعيد التي تضيفها</span>
          </div>
        </div>
        <div className="bg-[white] w-[50%] rounded-[13px] shadow-md flex flex-row justify-between  p-4">
          <div className="flex flex-col justify-around">
            <h3 className="font-bold">🔄 تحتاج مراجعة</h3>
            <p className="mt-4 text-[12px] text-[#7b899e]">ما في وحدات معلّمة للمراجعة حتى الآن. يمكنك تحديدها من صفحة أي مادة، أو إضافتها تلقائيًا من الأخطاء المسجلة.</p>
          </div>
          <div>
           <span className="text-[12px] block bg-[#eaf1ff] w-[60px] h-[30px] text-center text-[#2459db] font-bold rounded-[7px] p-1">0 وحدات</span>
          </div>
        </div>
      </div>

      <div className="bg-[white] shadow-md rounded-[13px] w-full h-full flex mt-4 p-[21px] max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
        <div className="flex flex-col  w-full">
          <div className="flex flex-row justify-between w-full">
            <div>
              <h3 className="font-bold text-[13px]">مقارنة مستوى المواد</h3>
              <p className="text-[11px] text-[#7b899e] mb-8">الأزرق لإنجاز الدروس، والأخضر لإتقان الإجابات. «لا بيانات» يعني لم تسجل إجابات في المادة.</p>
            </div>
            <div>
              <span className="border-[1px] pt-[8px] pb-[8px] pl-[13px] pr-[13px] rounded-[9px] text-[12px] font-bold border-[#e8edf6] cursor-pointer" onClick={showNotAvailable}>تحليل المستوى الكامل ←</span>
            </div>

         </div>
         <div className="flex flex row gap-8 text-[13px] font-medium">
          <h4 className="flex-1">المادة</h4>
          <h4 className="flex-1" >الإنجاز</h4>
          <h4 className="flex-1" >إتقان الأسئلة</h4>
          <h4></h4>
         </div>
         <hr className="mt-4 text-[#e8edf6]" />

      <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
          <span className="w-[180px]  text-[13px] text-[#1e293b]">رياضيات</span>

        <div className="flex-1 flex items-center gap-3 ">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

        <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">فيزياء</span>

          <div className="flex-1 flex items-center gap-3">
            <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
             <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
            </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
          </div>

          <div className="flex-1 flex items-center gap-3">
            <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
                <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
            </div>
              <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
            </div>
         </div>
         <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">كيمياء</span>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

        <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">العلوم الحياتية</span>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

        <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">اللغة العربية</span>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

        <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">اللغة الإنجليزية</span>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

        <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">التربية الإسلامية</span>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

        <div className="flex items-center gap-8 py-3 border-t border-[#eef1f6]">
            <span className="w-[180px]  text-[13px] text-[#1e293b]">تكنولوجيا المعلومات</span>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
          <span className="w-8  text-left text-[12px] text-[#7b899e]">0%</span>
        </div>

        <div className="flex-1 flex items-center gap-3">
          <div className="flex-1 h-[8px] bg-[#e5e9f2] rounded-full overflow-hidden">
            <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
          </div>
            <span className="w-8  text-left text-[12px] text-[#7b899e]">—</span>
          </div>
        </div>

          </div>

        </div>

      <div className="w-full h-[45px] flex mt-4 p-[10px] max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
        <div className="flex flex-row justify-between w-full">
          <div className="flex flex-col">
            <h3 className="text-[18px] font-bold">
              بطاقات المواد
            </h3>
            <p className="text-[12px] text-[#7b899e]">
              اسحب البطاقة لترتيبها، أو استخدم الأسهم، أو ثبّت موادك الأهم في الأعلى.
            </p>
          </div>
          <div>
          <span className="bg-[white] h-full border-[1px] pt-[8px] pb-[8px] pl-[13px] pr-[13px] rounded-[9px] text-[12px] font-bold border-[#e8edf6] cursor-pointer" onClick={showHidden}>إظهار المخفية ({hiddenSubjects.length})</span>
        </div>
        </div>

      </div>

      <div className="w-full h-full flex mt-4 p-[10px] flex flex-row gap-2 max-sm:w-[560px] ">
        <button className="bg-white w-[70px] h-[35px] text-[11px] text-center rounded-[99px] border-[1px] border-[#e8edf6] text-[#7b899e]" onClick={showNotAvailable}>
          كل المواد
        </button>
        <button className="bg-white w-[70px] h-[35px] text-[11px] text-center rounded-[99px] border-[1px] border-[#e8edf6] text-[#7b899e]" onClick={showNotAvailable}>
          تحتاج اهتماما
        </button>
        <button className="bg-white w-[70px] h-[35px] text-[11px] text-center rounded-[99px] border-[1px] border-[#e8edf6] text-[#7b899e] " onClick={showNotAvailable}>
          للمراجعة
        </button>
        <button className="bg-[white] w-[100px] h-[35px] text-[11px] text-center rounded-[99px] border-[1px] border-[#e8edf6] text-[#7b899e]" onClick={showNotAvailable}>
          لها هدف او امتحان
        </button>
      </div>

      <div className="w-full flex mt-4 p-[10px] flex-col gap-4 max-sm:w-[560px] max-md:w-[720px] max-lg:w-[960px]">
        <div className="grid grid-cols-2 gap-4">
          {subjects.map((subject, index) => (
            <div key={subject.name} className="bg-white h-full shadow-md rounded-[16px] p-4 flex flex-col gap-2 border border-[#f4f7fd] hover:border-[blue]">
              <div className="flex flex-row justify-between"> {/* الكبير */}
                <div> {/* فريم الصورة والكتابة */}
                  <div className="flex flex-row gap-2"> {/* الصورة */}
                    <img className="rounded-[16px] w-12" src={subject.image} alt={subject.name} />
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[15px] font-bold ">{subject.name}</h3>
                      <h4 className="text-[11px] text-[#7b899e]">0 من 9 دروس • 0/3 وحدات</h4>
                    </div>
                  </div>
                </div>
                <div className="w-[70px] h-8 bg-[#f7f9fd] [white] shadow-md  rounded-[9px] text-[12px] font-bold border-[#e8edf6] text-center flex justify-center">
                  <h4 className="text-[10px] text-[#7b899e] text-center content-center font-bold">حدد موعدًا</h4>
                </div>

              </div>
              <div className="flex flex-row justify-between" >
                <div className="flex flex-col gap-2 w-[100%]">
                  <h5 className="text-[12px] text-[#7b899e]">انجاز الدروس</h5>
                  <div className="h-[8px] bg-[#e8edf7] rounded-[99px] overflow-hidden">
                    <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-bold">0%</span>
                </div>

              </div>

              <div className="flex flex-row justify-between" >
                <div className="flex flex-col gap-2 w-[100%]">
                  <h5 className="text-[12px] text-[#7b899e]">اتقان الاسئلة المسجلة</h5>
                  <div className="h-[8px] bg-[#e8edf7] rounded-[99px] overflow-hidden">
                    <div className="h-full bg-[#3b82f6] rounded-full w-[0%]"></div>
                  </div>
                </div>
                <div>
                  <span className="text-[11px] font-bold">....</span>
                </div>

              </div>
              <div>
                <div>
                  <p className="text-[11px] text-[#7b899e]">📍 لم تبدأ أي درس بعد</p>
                </div>
              </div>

              <div>
                <div>
                  <p className="text-[11px] text-[#7b899e]"> <span>0</span> وحدات حتى الان</p>
                </div>
              </div>

              <div className="flex flex-row gap-3 ">
                <div>
                  <button className="bg-[#eaf1ff] text-[12px] text-[#2459db] font-bold rounded-[9px] pt-2 pl-2 pr-2 pb-2" onClick={showNotAvailable}>تابع الدرس</button>
                </div>
                <div>
                  <button className="border-1 border-[#e8edf6] text-[12px] rounded-[9px] pt-2 pl-2 pr-2 pb-2" onClick={showNotAvailable}>الهدف والامتحان</button>
                </div>
                <div>
                  <button className="border-1 border-[#e8edf6] text-[12px] rounded-[9px] pt-2 pl-2 pr-2 pb-2" onClick={showNotAvailable}>صفحة المادة</button>
                </div>
              </div>

              <hr className="text-[#e8edf7]" />

              <div className="flex flex-row gap-1 ">
                <div>
                  <button className="bg-[#eaf1ff]  border border-[white] hover:border-[black] text-[10px] text-[#2459db] font-bold rounded-[9px] pt-2 pl-2 pr-2 pb-2 " onClick={() => pinSubject(index)}>
                    {subject.pinned ? "📌 إلغاء التثبيت" : "📌 تثبيت"}
                  </button>
                </div>
                <div>
                  <button className="border-1 border-[#e8edf6] hover:border-[black] text-[10px] rounded-[9px] pt-2 pl-2 pr-2 pb-2" onClick={() => moveUp(index)}>↑</button>
                </div>
                <div>
                  <button className="border-1 border-[#e8edf6] hover:border-[black] text-[10px] rounded-[9px] pt-2 pl-2 pr-2 pb-2" onClick={() => moveDown(index)}>↓</button>
                </div>
                <div>
                  <button className="border-1 border-[#e8edf6] hover:border-[black] text-[10px] rounded-[9px] pt-2 pl-2 pr-2 pb-2" onClick={() => hideSubject(index)}>اخفاء</button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className="w-full h-[45px] flex mt-4 p-[10px]"></div>

    </main>
  );
}

export default Subjects;
