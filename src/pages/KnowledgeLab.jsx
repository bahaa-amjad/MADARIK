import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";

const STORAGE_KEY = "m-studio-v1";

const studioCatalog = [
  { id: "hunter", title: "اصطد الخطأ", emoji: "🐞", subtitle: "حدد أول خطوة خاطئة في حل مفصّل.", tag: "تحليل الأخطاء", time: "3 دقائق" },
  { id: "scienceLab", title: "مختبر مَدارك", emoji: "🔬", subtitle: "جرّب القوة والكتلة والدوال مباشرة.", tag: "تعلّم بالتجربة", time: "5 دقائق" },
  { id: "teach", title: "أنت الأستاذ", emoji: "🎓", subtitle: "اشرح لطالب افتراضي وصحّح سوء فهمه.", tag: "التعليم بالشرح", time: "4 دقائق" },
  { id: "grader", title: "أنت المصحّح", emoji: "📝", subtitle: "وزّع علامات الحل وقارنها بسلم نموذجي.", tag: "التقييم", time: "3 دقائق" },
  { id: "radar", title: "رادار اليقين", emoji: "🎯", subtitle: "قارن بين صحة إجابتك ومدى ثقتك بها.", tag: "الثقة المعرفية", time: "3 دقائق" },
  { id: "creator", title: "اصنع السؤال", emoji: "✍️", subtitle: "اكتب سؤالًا بأربعة خيارات واختبره محليًا.", tag: "صناعة المحتوى", time: "5 دقائق" },
  { id: "decision", title: "مسار القرار", emoji: "🧭", subtitle: "اختر مسار تجربة تتغير بياناتها بقراراتك.", tag: "حل المشكلات", time: "4 دقائق" }
];

function readStudioData() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      logs: Array.isArray(data.logs) ? data.logs.slice(0, 250) : [],
      questions: Array.isArray(data.questions) ? data.questions.slice(0, 35) : []
    };
  } catch {
    return { logs: [], questions: [] };
  }
}

export default function KnowledgeLab() {
  const [searchParams] = useSearchParams();
  const [studioData, setStudioData] = useState(readStudioData);
  const [selectedTool, setSelectedTool] = useState(() => studioCatalog.find((tool) => tool.id === searchParams.get("view")) || null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(studioData));
  }, [studioData]);

  const completed = new Set(studioData.logs.map(item => item.kind)).size;
  const total = studioData.logs.length;

  function studioCount(id) {
    return studioData.logs.filter(item => item.kind === id).length;
  }

  function logStudio(kind) {
    setStudioData(previous => ({
      ...previous,
      logs: [
        {
          id: Date.now(),
          kind,
          score: 0,
          max: 0,
          detail: "",
          subject: "رياضيات",
          when: new Date().toISOString()
        },
        ...previous.logs
      ].slice(0, 250)
    }));
  }

  return (
    <div dir="rtl" className="knowledge-lab min-h-screen bg-[#E8EDF6] pt-16 text-[#142847] md:pt-36">
      <style>{`
        .knowledge-lab * { box-sizing: border-box; }
        .knowledge-lab { font-family: Arial, sans-serif; }
        .knowledge-lab button { font-family: inherit; cursor: pointer; }

        .studio-page {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
          padding: 30px 0 45px;
        }

        .studio-pagehead {
          margin-bottom: 19px;
        }

        .studio-pagehead .eyebrow {
          font-size: 11px;
          color: #2459DB;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .studio-pagehead h1 {
          font-size: 25px;
          color: #142847;
          font-weight: 900;
          margin: 0 0 8px;
        }

        .studio-pagehead p {
          color: #64748b;
          font-size: 12px;
          line-height: 2;
          margin: 0;
        }

        .studio-banner {
          background: linear-gradient(120deg,#142847,#2459DB 65%,#2d8cbb);
          color: white;
          min-height: 208px;
          border-radius: 20px;
          padding: 29px 34px;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          align-items: center;
          overflow: hidden;
          position: relative;
        }

        .studio-banner:before {
          content: '';
          width: 320px;
          height: 320px;
          border: 48px solid #ffffff0a;
          border-radius: 50%;
          position: absolute;
          left: -125px;
          top: -140px;
          pointer-events: none;
        }

        .studio-banner > div {
          position: relative;
          z-index: 1;
        }

        .studio-overline {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 3px;
          color: #9de9ed;
        }

        .studio-banner h2 {
          font-size: 26px;
          margin: 8px 0;
          font-weight: 900;
        }

        .studio-banner p {
          font-size: 12px;
          line-height: 2;
          color: #d9e8ff;
          max-width: 610px;
        }

        .studio-banner-symbol {
          flex: 0 0 110px;
          width: 110px;
          height: 110px;
          border-radius: 27px;
          display: grid;
          place-items: center;
          background: #ffffff19;
          color: #9af5ff;
          font-size: 62px;
          font-weight: 800;
          border: 1px solid #ffffff50;
          transform: rotate(-8deg);
        }

        .studio-banner-symbol span {
          position: absolute;
          color: #ffdc9b;
          font-size: 21px;
          left: 20px;
          bottom: 8px;
        }

        .studio-banner-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 16px;
        }

        .studio-banner-actions button {
          border-radius: 10px;
          padding: 10px 16px;
          font-size: 11px;
          font-weight: 850;
          border: 1px solid transparent;
        }

        .studio-primary {
          background: white;
          color: #2459DB;
        }

        .studio-primary:hover {
          background: #EAF1FF;
        }

        .studio-secondary {
          color: white;
          border-color: #ffffff66 !important;
          background: #ffffff17;
        }

        .studio-secondary:hover {
          background: #ffffff30;
        }

        .studio-mini-stat {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 12px;
          margin: 15px 0 20px;
        }

        .studio-mini-stat > div {
          border: 1px solid #d9e1ed;
          background: #FFFFFF;
          border-radius: 13px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .studio-mini-stat strong {
          font-size: 23px;
          color: #2459DB;
          font-weight: 900;
        }

        .studio-mini-stat span {
          font-size: 11px;
          color: #64748b;
        }

        .studio-cards {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 16px;
        }

        .studio-tile {
          background: #FFFFFF;
          border: 1px solid #d9e1ed;
          border-radius: 18px;
          min-height: 213px;
          padding: 21px;
          display: flex;
          flex-direction: column;
          text-align: right;
          align-items: flex-start;
          gap: 10px;
          color: #142847;
          box-shadow: 0 3px 12px #14284708;
          transition: transform .18s,border-color .18s;
          width: 100%;
        }

        .studio-tile:hover {
          transform: translateY(-4px);
          border-color: #76a0ee;
        }

        .studio-tile:focus-visible {
          outline: 3px solid #91b1ff;
        }

        .studio-tile-emoji {
          display: grid;
          place-items: center;
          font-size: 26px;
          width: 53px;
          height: 53px;
          border-radius: 15px;
          background: #EAF1FF;
        }

        .studio-tile-title {
          font-size: 16px;
          font-weight: 900;
        }

        .studio-tile-text {
          font-size: 12px;
          line-height: 1.8;
          color: #64748b;
          min-height: 44px;
        }

        .studio-tile-bottom {
          margin-top: auto;
          padding-top: 11px;
          width: 100%;
          display: flex;
          justify-content: space-between;
          gap: 7px;
          font-size: 10px;
          color: #2459DB;
          border-top: 1px solid #e5eaf1;
        }

        .studio-notice {
          margin-top: 20px;
          border: 1px solid #d5e2f5;
          border-radius: 13px;
          background: #EAF1FF;
          color: #52657e;
          padding: 13px 16px;
          font-size: 11px;
          line-height: 2;
        }

        .studio-dialog-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 18px;
          background: #14284799;
        }

        .studio-dialog {
          width: min(430px, 100%);
          background: white;
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 20px 70px #14284735;
        }

        .studio-dialog-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 17px;
        }

        .studio-dialog-icon {
          width: 52px;
          height: 52px;
          border-radius: 15px;
          display: grid;
          place-items: center;
          background: #EAF1FF;
          font-size: 27px;
        }

        .studio-dialog-close {
          width: 34px;
          height: 34px;
          border: 1px solid #dce3ed;
          border-radius: 9px;
          background: white;
          color: #64748b;
          font-size: 20px;
        }

        .studio-dialog h2 {
          font-size: 20px;
          margin: 7px 0;
          color: #142847;
        }

        .studio-dialog p {
          color: #64748b;
          font-size: 12px;
          line-height: 2;
        }

        .studio-dialog-actions {
          display: flex;
          gap: 9px;
          margin-top: 20px;
        }

        .studio-dialog-actions button {
          border-radius: 9px;
          padding: 11px 16px;
          font-size: 11px;
          font-weight: 800;
        }

        .studio-dialog-start {
          flex: 1;
          background: #2459DB;
          color: white;
          border: 0;
        }

        .studio-dialog-start:hover {
          background: #1D46AD;
        }

        .studio-dialog-cancel {
          border: 1px solid #dce3ed;
          color: #64748b;
          background: white;
        }

        @media(max-width:1050px) {
          .studio-cards {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
        }

        @media(max-width:650px) {
          .studio-page {
            width: calc(100% - 28px);
            padding-top: 22px;
          }

          .studio-banner {
            padding: 23px;
            min-height: 225px;
          }

          .studio-banner h2 {
            font-size: 21px;
          }

          .studio-banner-symbol {
            display: none;
          }

          .studio-mini-stat {
            grid-template-columns: 1fr;
          }

          .studio-mini-stat > div {
            padding: 11px 15px;
          }

          .studio-cards {
            grid-template-columns: 1fr;
          }

          .studio-tile {
            min-height: 165px;
          }
        }
      `}</style>

      <main className="studio-page">
        <header className="studio-pagehead">
          <div className="studio-pagehead eyebrow">
            مَدارك / مساحة الابتكار
          </div>

          <h1>مختبر مَدارك</h1>

          <p>
            تجارب تفاعلية مستقلة عن أدوات الدراسة التقليدية؛ اختر ما تريد تجربته.
          </p>
        </header>

        <section className="studio-banner">
          <div>
            <span className="studio-overline">
              MA D A R E K • STUDIO
            </span>

            <h2>تعلّم بطريقة ما جرّبتها قبل ✨</h2>

            <p>
              سبع تجارب للتفكير، والتفسير، واتخاذ القرار.
              إجاباتك ونتائجك محفوظة في متصفحك.
            </p>

            <div className="studio-banner-actions">
              <button
                className="studio-primary"
                onClick={() => setSelectedTool(studioCatalog[0])}
              >
                ابدأ اصطد الخطأ ←
              </button>

              <Link className="studio-secondary" to="/react/level-analysis">
                تحليل المستوى
              </Link>
            </div>
          </div>

          <div className="studio-banner-symbol">
            ✦
            <span>7</span>
          </div>
        </section>

        <section className="studio-mini-stat">
          <div>
            <strong>{completed} / 7</strong>
            <span>أدوات جرّبتها</span>
          </div>

          <div>
            <strong>{total}</strong>
            <span>محاولات وتجارب محفوظة</span>
          </div>

          <div>
            <strong>{studioData.questions.length}</strong>
            <span>أسئلة من إنشائك</span>
          </div>
        </section>

        <section className="studio-cards">
          {studioCatalog.map(tool => (
            <button
              key={tool.id}
              className="studio-tile"
              onClick={() => setSelectedTool(tool)}
            >
              <span className="studio-tile-emoji">
                {tool.emoji}
              </span>

              <span className="studio-tile-title">
                {tool.title}
              </span>

              <span className="studio-tile-text">
                {tool.subtitle}
              </span>

              <span className="studio-tile-bottom">
                <span>{tool.tag}</span>

                <span>
                  {studioCount(tool.id)} تجربة
                  <span aria-hidden="true"> ←</span>
                </span>
              </span>
            </button>
          ))}
        </section>

        <div className="studio-notice">
          هذه أمثلة تعليمية صُممت لاختبار فكرة كل ميزة.
          لا توجد مشاركة عامة أو نموذج ذكاء اصطناعي متصل أو تقييم وزاري رسمي.
        </div>
      </main>

      {selectedTool && (
        <div
          className="studio-dialog-overlay"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setSelectedTool(null);
            }
          }}
        >
          <div className="studio-dialog" dir="rtl">
            <div className="studio-dialog-top">
              <span className="studio-dialog-icon">
                {selectedTool.emoji}
              </span>

              <button
                className="studio-dialog-close"
                onClick={() => setSelectedTool(null)}
              >
                ×
              </button>
            </div>

            <span className="text-xs font-bold text-[#2459DB]">
              {selectedTool.tag}
            </span>

            <h2>{selectedTool.title}</h2>

            <p>{selectedTool.subtitle}</p>

            <p>
              الوقت المتوقع: {selectedTool.time}
            </p>

            <div className="studio-dialog-actions">
              <button
                className="studio-dialog-start"
                onClick={() => {
                  logStudio(selectedTool.id);
                  setSelectedTool(null);
                }}
              >
                تسجيل تجربة
              </button>

              <button
                className="studio-dialog-cancel"
                onClick={() => setSelectedTool(null)}
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}