import React, { useMemo, useState } from "react";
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

export default function CurriculumSearch() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get("q") || "");
  const [filter, setFilter] = useState("all");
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
    <main
      dir="rtl"
      className="curriculum-search min-h-screen bg-[#E8EDF6] px-4 pb-8 pt-24 text-[#142847] sm:px-7 md:pt-44"
    >
      <style>{`
        .curriculum-search * { box-sizing: border-box; }

        .curriculum-search {
          font-family: Arial, sans-serif;
        }

        .curriculum-search button, .curriculum-search input {
          font-family: inherit;
        }

        .search-page {
          width: 100%;
          max-width: 1120px;
          margin: auto;
        }

        .page-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .eyebrow {
          color: #2459DB;
          font-size: 11px;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .page-head h1 {
          font-size: 25px;
          font-weight: 900;
          margin: 0 0 8px;
          color: #142847;
        }

        .page-head p {
          color: #64748b;
          font-size: 12px;
          line-height: 1.9;
          margin: 0;
        }

        .search-card {
          background: #FFFFFF;
          border: 1px solid #dce4ef;
          border-radius: 17px;
          padding: 22px;
          box-shadow: 0 3px 12px #14284708;
        }

        .search-input-wrap {
          display: flex;
          align-items: center;
          gap: 11px;
          border: 1px solid #dce4ef;
          background: #FFFFFF;
          border-radius: 12px;
          padding: 0 14px;
          min-height: 53px;
          transition: border-color .2s, box-shadow .2s;
        }

        .search-input-wrap:focus-within {
          border-color: #2459DB;
          box-shadow: 0 0 0 3px #2459DB18;
        }

        .search-icon {
          color: #2459DB;
          flex-shrink: 0;
          font-size: 20px;
        }

        .search-input-wrap input {
          flex: 1;
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #142847;
          font-size: 13px;
          padding: 14px 0;
        }

        .search-input-wrap input::placeholder {
          color: #94a3b8;
        }

        .clear-btn {
          border: 0;
          background: #EAF1FF;
          color: #2459DB;
          border-radius: 8px;
          padding: 8px 13px;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }

        .clear-btn:hover {
          background: #dce8ff;
        }

        .search-subtitle {
          margin: 12px 0 18px;
          color: #64748b;
          font-size: 11px;
          line-height: 1.9;
        }

        .feature-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 17px;
        }

        .feature-chip {
          border: 1px solid #dce4ef;
          border-radius: 99px;
          padding: 9px 14px;
          background: #FFFFFF;
          font-size: 11px;
          font-weight: 750;
          color: #64748b;
          cursor: pointer;
          transition: .18s;
        }

        .feature-chip:hover {
          border-color: #9ab7ee;
          color: #2459DB;
        }

        .feature-chip.active {
          color: #2459DB;
          background: #EAF1FF;
          border-color: #9ab7ee;
        }

        .results-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 0 10px;
          border-top: 1px solid #e7edf5;
        }

        .results-heading strong {
          font-size: 12px;
          color: #142847;
        }

        .results-heading span {
          color: #64748b;
          font-size: 10px;
        }

        .search-result {
          width: 100%;
          text-align: right;
          border: 1px solid #dce4ef;
          border-radius: 13px;
          padding: 14px;
          background: #FFFFFF;
          display: flex;
          gap: 12px;
          align-items: center;
          color: #142847;
          cursor: pointer;
          margin-bottom: 9px;
          transition: .18s;
        }

        .search-result:hover {
          border-color: #7fa8ee;
          background: #EAF1FF;
          transform: translateY(-1px);
        }

        .result-icon {
          background: #EAF1FF;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: #2459DB;
          font-size: 19px;
        }

        .result-info {
          flex: 1;
          min-width: 0;
        }

        .result-info strong {
          font-size: 13px;
          display: block;
          overflow-wrap: anywhere;
        }

        .result-info p {
          font-size: 11px;
          color: #64748b;
          margin: 5px 0 0;
          line-height: 1.6;
        }

        .result-type {
          background: #f1f4f8;
          color: #64748b;
          border-radius: 7px;
          padding: 6px 9px;
          font-size: 10px;
          white-space: nowrap;
        }

        .result-open {
          color: #2459DB;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
        }

        .empty-state {
          border: 1px dashed #b9cae6;
          border-radius: 15px;
          background: #EAF1FF;
          padding: 30px 17px;
          text-align: center;
          color: #64748b;
          line-height: 2;
        }

        .empty-state strong {
          display: block;
          font-size: 14px;
          color: #142847;
        }

        .empty-state p {
          font-size: 11px;
          margin: 5px 0 0;
        }

        .result-dialog-overlay {
          position: fixed;
          inset: 0;
          background: #14284799;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          z-index: 50;
        }

        .result-dialog {
          width: min(420px, 100%);
          background: white;
          border-radius: 17px;
          padding: 23px;
          box-shadow: 0 20px 70px #14284735;
        }

        .result-dialog h2 {
          font-size: 19px;
          margin: 0 0 9px;
        }

        .result-dialog p {
          font-size: 12px;
          color: #64748b;
          line-height: 1.9;
        }

        .dialog-close {
          border: 0;
          border-radius: 9px;
          background: #EAF1FF;
          color: #2459DB;
          padding: 10px 16px;
          font-weight: 800;
          font-size: 11px;
          cursor: pointer;
          margin-top: 12px;
        }

        @media(max-width:650px) {
          .search-card { padding: 15px; }
          .page-head h1 { font-size: 22px; }
          .result-type { display: none; }
          .search-result { padding: 11px; gap: 9px; }
          .result-info strong { font-size: 12px; }
          .feature-tabs { gap: 6px; }
          .feature-chip { padding: 8px 11px; }
        }
      `}</style>

      <div className="search-page">
        <header className="page-head">
          <div>
            <div className="eyebrow">التعلّم / البحث</div>
            <h1>البحث داخل المنهاج</h1>
            <p>
              ابحث في أسماء المواد والوحدات والأدوات المتوفرة في النموذج الأولي.
            </p>
          </div>
        </header>

        <section className="search-card">
          <div className="search-input-wrap">
            <span className="search-icon">⌕</span>

            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث عن التكامل، المشتقة، فيزياء، الملخصات..."
              aria-label="بحث داخل المنهاج"
            />

            <button
              className="clear-btn"
              type="button"
              onClick={clearSearch}
            >
              مسح
            </button>
          </div>

          <p className="search-subtitle">
            نتائج من العناوين المفهرسة فقط؛ لا يوجد بحث بالذكاء الاصطناعي أو في محتويات الملفات بعد.
          </p>

          <div className="feature-tabs">
            <button
              className={`feature-chip ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              جميع المواد
            </button>

            {subjects.map((subject) => (
              <button
                key={subject}
                className={`feature-chip ${filter === subject ? "active" : ""}`}
                onClick={() => setFilter(subject)}
              >
                {subject}
              </button>
            ))}
          </div>

          <div className="results-heading">
            <strong>نتائج البحث</strong>
            <span>{results.length} نتيجة</span>
          </div>

          <div>
            {results.length > 0 ? (
              results.map((item, index) => (
                <button
                  className="search-result"
                  key={`${item.subject}-${item.title}-${index}`}
                  onClick={() => setSelectedResult(item)}
                >
                  <span className="result-icon">
                    {item.kind === "unit" ? "▤" : "⌕"}
                  </span>

                  <span className="result-info">
                    <strong>{item.title}</strong>
                    <p>
                      {item.subject} · {item.detail}
                    </p>
                  </span>

                  <span className="result-type">
                    {kindNames[item.kind]}
                  </span>

                  <span className="result-open">
                    عرض ←
                  </span>
                </button>
              ))
            ) : (
              <div className="empty-state">
                <strong>لا توجد نتائج مطابقة</strong>
                <p>
                  جرّب اسم مادة أو وحدة أخرى. البحث هنا ضمن فهرس المحتوى التجريبي فقط.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {selectedResult && (
        <div
          className="result-dialog-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedResult(null);
            }
          }}
        >
          <div className="result-dialog">
            <div className="eyebrow">{kindNames[selectedResult.kind]}</div>

            <h2>{selectedResult.title}</h2>

            <p>
              المادة: {selectedResult.subject}
            </p>

            <p>{selectedResult.detail}</p>

            <button
              className="dialog-close"
              onClick={() => setSelectedResult(null)}
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </main>
  );
}