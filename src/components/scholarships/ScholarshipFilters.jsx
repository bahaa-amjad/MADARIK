import useToggle from "../../hooks/useToggle.js";
import { panelClasses } from "../../styles/tailwindClasses.js";

const filterFieldClasses = "w-full rounded-lg border border-[#D2DCEA] bg-[#F5F7FB] px-3 py-2 text-[#52647A]";

export default function ScholarshipFilters({ buttonClasses }) {
  const { isOpen: showFilters, toggle: toggleFilters } = useToggle(true);

  function showFilterAlert() {
    window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً");
  }

  return (
    <aside aria-labelledby="filter-title" className={panelClasses}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="filter-title" className="text-lg font-bold text-[#142847]">خيارات البحث</h2>
        <button type="button" aria-expanded={showFilters} aria-controls="filter-options" onClick={toggleFilters} className={buttonClasses}>
          {showFilters ? "إخفاء خيارات البحث" : "عرض خيارات البحث"}
        </button>
      </div>

      <div id="filter-options" hidden={!showFilters}>
        <p id="filter-description" className="mb-3 mt-1 text-sm text-[#52647A]">الفلاتر قيد الإعداد.</p>

        <fieldset aria-describedby="filter-description" className="grid gap-3 text-sm text-[#52647A]">
          <legend className="sr-only">فلاتر التخصصات الجامعية</legend>
          <button type="button" onClick={showFilterAlert} className={filterFieldClasses}>مسح الخيارات</button>

          <label className="grid gap-1">
            المعدل
            <input type="number" placeholder="أدخل معدلك" value="" onChange={showFilterAlert} className={filterFieldClasses} />
          </label>

          {[
            { label: "الفرع", placeholder: "اختر الفرع", options: ["الأدبي", "العلمي", "الصناعي"] },
            { label: "المنطقة", placeholder: "اختر المنطقة", options: ["الضفة الغربية", "قطاع غزة"] },
            { label: "المدينة", placeholder: "اختر المدينة", options: ["نابلس", "رام الله", "الخليل", "جنين", "غزة"] },
            { label: "الجامعة", placeholder: "اختر الجامعة", options: ["جامعة النجاح الوطنية"] },
            { label: "الدرجة العلمية", placeholder: "اختر الدرجة العلمية", options: ["دبلوم", "بكالوريوس", "ماجستير", "دكتوراه"] },
          ].map(({ label, placeholder, options }) => (
            <label key={label} className="grid gap-1">
              {label}
              <select value="" onChange={showFilterAlert} className={filterFieldClasses}>
                <option value="" disabled>{placeholder}</option>
                {options.map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          ))}

          <label className="grid gap-1">
            الرسوم الدراسية
            <input type="range" min="0" max="10000" value="10000" onChange={showFilterAlert} className="w-full accent-[#2459DB]" />
            <span>حتى 10,000 دينار</span>
          </label>

          <label className="grid gap-1">
            التصنيف
            <select value="" onChange={showFilterAlert} className={filterFieldClasses}>
              <option value="" disabled>اختر التصنيف الرئيسي</option>
              {["الصحة", "الهندسة", "العلوم", "التكنولوجيا", "العلوم الإنسانية"].map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>

          <div className="grid gap-2 border-t border-[#D2DCEA] pt-3">
            <p className="font-medium">خيارات إضافية</p>
            {["برامج جديدة", "برامج مميزة", "للإناث فقط"].map((label) => (
              <label key={label} className="flex items-center gap-2">
                <input type="checkbox" checked={false} onChange={showFilterAlert} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </aside>
  );
}
