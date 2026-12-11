import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";

const subjects = [
  "رياضيات",
  "فيزياء",
  "كيمياء",
  "العلوم الحياتية",
  "اللغة العربية",
  "اللغة الإنجليزية",
  "التربية الإسلامية",
  "تكنولوجيا المعلومات",
];

const searchIndex = [
  { title: "رياضيات", subject: "رياضيات", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "التفاضل والتكامل", subject: "رياضيات", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "النهايات والاتصال", subject: "رياضيات", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الاشتقاق", subject: "رياضيات", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "التكامل", subject: "رياضيات", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "أسئلة السنوات", subject: "رياضيات", kind: "papers", detail: "أداة داخل صفحة المادة" },
  { title: "الامتحان التجريبي", subject: "رياضيات", kind: "papers", detail: "أداة داخل صفحة المادة" },
  { title: "الملخصات", subject: "رياضيات", kind: "summaries", detail: "أداة داخل صفحة المادة" },
  { title: "دفتر الأخطاء", subject: "رياضيات", kind: "papers", detail: "أداة داخل صفحة المادة" },
  { title: "مشتقة الاقتران x²+3x", subject: "رياضيات", kind: "question", detail: "سؤال تدريبي عن المشتقة" },

  { title: "فيزياء", subject: "فيزياء", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "الحركة", subject: "فيزياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "القوى والحركة", subject: "فيزياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الطاقة", subject: "فيزياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الكهرباء", subject: "فيزياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "أسئلة السنوات", subject: "فيزياء", kind: "papers", detail: "أداة داخل صفحة المادة" },
  { title: "الملخصات", subject: "فيزياء", kind: "summaries", detail: "أداة داخل صفحة المادة" },

  { title: "كيمياء", subject: "كيمياء", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "التركيب الذري", subject: "كيمياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الروابط الكيميائية", subject: "كيمياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "التفاعلات الكيميائية", subject: "كيمياء", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "أسئلة السنوات", subject: "كيمياء", kind: "papers", detail: "أداة داخل صفحة المادة" },
  { title: "الملخصات", subject: "كيمياء", kind: "summaries", detail: "أداة داخل صفحة المادة" },

  { title: "العلوم الحياتية", subject: "العلوم الحياتية", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "الخلية", subject: "العلوم الحياتية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الوراثة", subject: "العلوم الحياتية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "أجهزة جسم الإنسان", subject: "العلوم الحياتية", kind: "unit", detail: "وحدة من فروع المادة" },

  { title: "اللغة العربية", subject: "اللغة العربية", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "النحو والصرف", subject: "اللغة العربية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "البلاغة", subject: "اللغة العربية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الأدب والنصوص", subject: "اللغة العربية", kind: "unit", detail: "وحدة من فروع المادة" },

  { title: "اللغة الإنجليزية", subject: "اللغة الإنجليزية", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "Grammar", subject: "اللغة الإنجليزية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "Vocabulary", subject: "اللغة الإنجليزية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "Reading", subject: "اللغة الإنجليزية", kind: "unit", detail: "وحدة من فروع المادة" },

  { title: "التربية الإسلامية", subject: "التربية الإسلامية", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "القرآن الكريم", subject: "التربية الإسلامية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الحديث الشريف", subject: "التربية الإسلامية", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "الفقه الإسلامي", subject: "التربية الإسلامية", kind: "unit", detail: "وحدة من فروع المادة" },

  { title: "تكنولوجيا المعلومات", subject: "تكنولوجيا المعلومات", kind: "subject", detail: "صفحة المادة وفروعها" },
  { title: "مفاهيم تكنولوجيا المعلومات", subject: "تكنولوجيا المعلومات", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "تطبيقات الحاسوب", subject: "تكنولوجيا المعلومات", kind: "unit", detail: "وحدة من فروع المادة" },
  { title: "المشروعات التقنية", subject: "تكنولوجيا المعلومات", kind: "unit", detail: "وحدة من فروع المادة" },

  { title: "مَدارك إنقاذ", subject: "جميع المواد", kind: "tool", detail: "تشخيص الفاقد والتراكم وخطة الطوارئ" },
  { title: "منتدى الطلاب", subject: "مجتمع مَدارك", kind: "tool", detail: "نقاشات دراسية وأسئلة وتعليقات ومحفوظات" },
  { title: "تبادل الكتب والملخصات", subject: "مجتمع مَدارك", kind: "tool", detail: "مبادرة مشاركة الكتب والملخصات وطلبات الاحتياج" },
  { title: "اصطد الخطأ", subject: "مختبر مَدارك", kind: "studio", detail: "حدد أول خطوة خاطئة في حل مفصّل" },
  { title: "مختبر مَدارك", subject: "مختبر مَدارك", kind: "studio", detail: "جرّب القوة والكتلة والدوال مباشرة" },
];

function normalizeTerm(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064b-\u065f\u0670ـ]/g, "")
    .replace(/[إأآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

const kindNames = {
  subject: "مادة دراسية",
  unit: "وحدة دراسية",
  papers: "بنك الأسئلة",
  summaries: "ملخصات",
  question: "سؤال تدريبي",
  tool: "أداة تعليمية",
  studio: "مختبر مَدارك",
};

const eyebrowClass = "mb-2 text-[12px] font-extrabold text-[#2459DB]";

function SearchFilters({ filter, onFilter }) {
  return (
    <div className="mb-[17px] flex flex-wrap gap-1.5 sm:gap-[7px]">
      {["all", ...subjects].map((subject) => (
        <button
          key={subject}
          type="button"
          className="cursor-pointer rounded-full border border-[#dce4ef] bg-white px-[11px] py-2 text-[12px] font-bold text-slate-500 transition hover:border-[#9ab7ee] hover:text-[#2459DB] aria-pressed:border-[#9ab7ee] aria-pressed:bg-[#EAF1FF] aria-pressed:text-[#2459DB] sm:px-3.5 sm:py-[9px]"
          aria-pressed={filter === subject}
          onClick={() => onFilter(subject)}
        >
          {subject === "all" ? "جميع المواد" : subject}
        </button>
      ))}
    </div>
  );
}

function SearchResults({ results, onSelect }) {
  return (
    <>
      <div className="flex items-center justify-between border-t border-[#e7edf5] pt-3.5 pb-2.5">
        <strong className="text-xs">نتائج البحث</strong>
        <span className="text-[12px] text-slate-500" aria-live="polite">{results.length} نتيجة</span>
      </div>
      {results.length === 0 ? (
        <div className="rounded-[15px] border border-dashed border-[#b9cae6] bg-[#EAF1FF] px-[17px] py-[30px] text-center leading-loose">
          <strong className="block text-sm">لا توجد نتائج مطابقة</strong>
          <p className="mt-[5px] text-[12px] text-slate-500">
            جرّب اسم مادة أو وحدة أخرى. البحث هنا ضمن فهرس المحتوى التجريبي فقط.
          </p>
        </div>
      ) : (
        results.map((item, index) => (
          <button
            type="button"
            className="mb-[9px] flex w-full cursor-pointer items-center gap-[9px] rounded-[13px] border border-[#dce4ef] bg-white p-[11px] text-right transition hover:-translate-y-px hover:border-[#7fa8ee] hover:bg-[#EAF1FF] sm:gap-3 sm:p-3.5"
            key={item.subject + "-" + item.title + "-" + index}
            onClick={() => onSelect(item)}
          >
            <span className="grid size-[42px] shrink-0 place-items-center rounded-[11px] bg-[#EAF1FF] text-[19px] text-[#2459DB]" aria-hidden="true">
              {item.kind === "unit" ? "▤" : "⌕"}
            </span>
            <span className="min-w-0 flex-1">
              <strong className="block [overflow-wrap:anywhere] text-base font-bold sm:text-lg">{item.title}</strong>
              <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.subject} · {item.detail}</span>
            </span>
            <span className="hidden shrink-0 rounded-[7px] bg-[#f1f4f8] px-[9px] py-1.5 text-[12px] text-slate-500 sm:inline">
              {kindNames[item.kind]}
            </span>
            <span className="shrink-0 text-[12px] font-extrabold text-[#2459DB]">عرض ←</span>
          </button>
        ))
      )}
    </>
  );
}

function ResultDialog({ result, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#142847]/60 p-[18px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <div role="dialog" aria-labelledby="curriculum-result-title" className="w-full max-w-[420px] rounded-[17px] bg-white p-[23px] shadow-xl">
        <div className={eyebrowClass}>{kindNames[result.kind]}</div>
        <h2 id="curriculum-result-title" className="mb-[9px] text-[19px] font-bold">{result.title}</h2>
        <p className="text-xs leading-[1.9] text-slate-500">المادة: {result.subject}</p>
        <p className="text-xs leading-[1.9] text-slate-500">{result.detail}</p>
        <button type="button" autoFocus onClick={onClose} className="mt-3 cursor-pointer rounded-[9px] bg-[#EAF1FF] px-4 py-2.5 text-[12px] font-extrabold text-[#2459DB] hover:bg-blue-100">
          إغلاق
        </button>
      </div>
    </div>
  );
}

export default function CurriculumSearch() {
  const [searchParams] = useSearchParams();
  const incomingQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(incomingQuery);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setQuery(incomingQuery);
  }, [incomingQuery]);
  const [selectedResult, setSelectedResult] = useState(null);

  const results = useMemo(() => {
    const normalizedQuery = normalizeTerm(query);

    return searchIndex
      .filter((item) => {
        const matchesSubject =
          filter === "all" || item.subject === filter;

        const searchableText = normalizeTerm(
          item.title + " " + item.subject + " " + item.detail
        );

        const matchesQuery =
          !normalizedQuery || searchableText.includes(normalizedQuery);

        return matchesSubject && matchesQuery;
      })
      .slice(0, 45);
  }, [query, filter]);

  function clearSearch() {
    setQuery("");
  }

  return (
    <main dir="rtl" className="madarik-page">
      <div className="mx-auto max-w-[1120px]">
        <header className="mb-5">
          <div className={eyebrowClass}>التعلّم / البحث</div>
          <h1 className="mb-2 text-[22px] font-black sm:text-[25px]">البحث داخل المنهاج</h1>
          <p className="text-base leading-relaxed text-slate-600">
            ابحث في أسماء المواد والوحدات والأدوات المتوفرة في النموذج الأولي.
          </p>
        </header>

        <section className="rounded-[17px] border border-[#dce4ef] bg-white p-[15px] shadow-sm sm:p-[22px]">
          <div className="flex min-h-[53px] items-center gap-[11px] rounded-xl border border-[#dce4ef] bg-white px-3.5 transition focus-within:border-[#2459DB] focus-within:ring-3 focus-within:ring-[#2459DB]/10">
            <span className="shrink-0 text-xl text-[#2459DB]" aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent py-3.5 text-[13px] outline-none placeholder:text-slate-400"
              placeholder="ابحث عن التكامل، المشتقة، فيزياء، الملخصات..."
              aria-label="بحث داخل المنهاج"
            />
            <button type="button" onClick={clearSearch} className="shrink-0 cursor-pointer rounded-lg bg-[#EAF1FF] px-[13px] py-2 text-[12px] font-extrabold text-[#2459DB] hover:bg-blue-100">
              مسح
            </button>
          </div>

          <p className="mt-3 mb-[18px] text-[12px] leading-[1.9] text-slate-500">
            نتائج من العناوين المفهرسة فقط؛ لا يوجد بحث بالذكاء الاصطناعي أو في محتويات الملفات بعد.
          </p>
          <SearchFilters filter={filter} onFilter={setFilter} />
          <SearchResults results={results} onSelect={setSelectedResult} />
        </section>
      </div>

      {selectedResult && <ResultDialog result={selectedResult} onClose={() => setSelectedResult(null)} />}
    </main>
  );
}
