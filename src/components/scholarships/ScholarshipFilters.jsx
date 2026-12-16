import useToggle from "../../hooks/useToggle.js";
import { panelClasses, scholarshipButtonClasses } from "../../styles/tailwindClasses.js";

const filterFieldClasses = "w-full rounded-lg border border-line bg-field px-3 py-2 text-muted";

const filters = [
  { label: "الفرع", options: ["الأدبي", "العلمي", "الصناعي"] },
  { label: "المنطقة", options: ["الضفة الغربية", "قطاع غزة"] },
  { label: "المدينة", options: ["نابلس", "رام الله", "الخليل", "جنين", "غزة"] },
  { label: "الجامعة", options: ["جامعة النجاح الوطنية"] },
  { label: "الدرجة العلمية", options: ["دبلوم", "بكالوريوس", "ماجستير", "دكتوراه"] },
];

function showFilterAlert() {
  window.alert("للأسف الشديد لسا ما ضفت اشي حاول مجدداً");
}

function FilterSelect({ label, placeholder = "اختر " + label, options }) {
  return (
    <label className="grid gap-1">
      {label}
      <select value="" onChange={showFilterAlert} className={filterFieldClasses}>
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function ScholarshipFilters() {
  const { isOpen: showFilters, toggle: toggleFilters } = useToggle(true);

  return (
    <aside aria-labelledby="filter-title" className={panelClasses}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="filter-title" className="text-lg font-bold text-navy">خيارات البحث</h2>
        <button type="button" aria-expanded={showFilters} aria-controls="filter-options" onClick={toggleFilters} className={scholarshipButtonClasses}>{showFilters ? "إخفاء خيارات البحث" : "عرض خيارات البحث"}</button>
      </div>

      <div id="filter-options" hidden={!showFilters}>
        <p id="filter-description" className="mb-3 mt-1 text-sm text-muted">الفلاتر قيد الإعداد.</p>

        <fieldset aria-describedby="filter-description" className="grid gap-3 text-sm text-muted">
          <legend className="sr-only">فلاتر التخصصات الجامعية</legend>
          <button type="button" onClick={showFilterAlert} className={filterFieldClasses}>مسح الخيارات</button>

          <label className="grid gap-1">
            المعدل
            <input type="number" placeholder="أدخل معدلك" value="" onChange={showFilterAlert} className={filterFieldClasses} />
          </label>

          {filters.map(({ label, options }) => (
            <FilterSelect key={label} label={label} options={options} />
          ))}

          <label className="grid gap-1">
            الرسوم الدراسية
            <input type="range" min="0" max="10000" value="10000" onChange={showFilterAlert} className="w-full accent-primary" />
            <span>حتى 10,000 دينار</span>
          </label>

          <FilterSelect label="التصنيف" placeholder="اختر التصنيف الرئيسي" options={["الصحة", "الهندسة", "العلوم", "التكنولوجيا", "العلوم الإنسانية"]} />

          <div className="grid gap-2 border-t border-line pt-3">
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
