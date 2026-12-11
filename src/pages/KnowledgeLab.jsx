import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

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

function LabBanner({ onStart }) {
  const actionClass = "rounded-[10px] px-4 py-2.5 text-[12px] font-extrabold";

  return (
    <section className="relative flex min-h-[225px] items-center justify-between gap-[15px] overflow-hidden rounded-[20px] bg-linear-[120deg] from-[#142847] via-[#2459DB] via-65% to-[#2d8cbb] p-[23px] text-white sm:min-h-52 sm:px-[34px] sm:py-[29px]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-[140px] -left-[125px] size-80 rounded-full border-[48px] border-white/5" />
      <div className="relative min-w-0">
        <span className="text-[12px] font-black tracking-[3px] text-[#9de9ed]">MA D A R E K • STUDIO</span>
        <h2 className="my-2 text-[21px] font-black sm:text-[26px]">تعلّم بطريقة ما جرّبتها قبل ✨</h2>
        <p className="max-w-[610px] text-xs leading-loose text-[#d9e8ff]">
          سبع تجارب للتفكير، والتفسير، واتخاذ القرار.
          إجاباتك ونتائجك محفوظة في متصفحك.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button type="button" onClick={onStart} className={actionClass + " cursor-pointer border border-transparent bg-white text-[#2459DB] hover:bg-[#EAF1FF]"}>
            ابدأ اصطد الخطأ ←
          </button>
          <a href={import.meta.env.BASE_URL + "level-analysis.html"} className={actionClass + " border border-white/40 bg-white/10 hover:bg-white/20"}>
            تحليل المستوى
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="relative hidden size-[110px] shrink-0 -rotate-[8deg] place-items-center rounded-[27px] border border-white/30 bg-white/10 text-[62px] font-extrabold text-[#9af5ff] sm:grid">
        ✦
        <span className="absolute bottom-2 left-5 text-[21px] text-[#ffdc9b]">{studioCatalog.length}</span>
      </div>
    </section>
  );
}

function LabStats({ completed, total, questions }) {
  const stats = [
    { label: "أدوات جرّبتها", value: completed },
    { label: "محاولات وتجارب محفوظة", value: total },
    { label: "أسئلة من إنشائك", value: questions },
  ];

  return (
    <section className="mt-[15px] mb-5 grid gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-center gap-3.5 rounded-[13px] border border-[#d9e1ed] bg-white px-[15px] py-[11px] sm:p-4">
          <strong className="shrink-0 text-2xl font-black text-[#2459DB]">
            {stat.label === "أدوات جرّبتها" ? <><bdi>{stat.value}</bdi> من <bdi>{studioCatalog.length}</bdi></> : <bdi dir="ltr">{stat.value}</bdi>}
          </strong>
          <span className="text-sm leading-relaxed text-slate-600">{stat.label}</span>
        </div>
      ))}
    </section>
  );
}

function LabTools({ countFor, onSelect }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 min-[1051px]:grid-cols-3">
      {studioCatalog.map((tool) => (
        <button
          key={tool.id}
          type="button"
          onClick={() => onSelect(tool)}
          className="flex min-h-[190px] w-full cursor-pointer flex-col items-start gap-3 rounded-[18px] border border-[#d9e1ed] bg-white p-5 text-right shadow-sm transition hover:-translate-y-1 hover:border-[#76a0ee] focus-visible:outline-3 focus-visible:outline-[#91b1ff] sm:min-h-[220px]"
        >
          <span className="grid size-[53px] place-items-center rounded-[15px] bg-[#EAF1FF] text-[26px]" aria-hidden="true">{tool.emoji}</span>
          <span className="font-black">{tool.title}</span>
          <span className="text-sm leading-relaxed text-slate-600">{tool.subtitle}</span>
          <span className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 border-t border-[#e5eaf1] pt-3 text-sm font-semibold text-[#2459DB]">
            <span>{tool.tag}</span>
            <span>{countFor(tool.id)} تجربة <span aria-hidden="true">←</span></span>
          </span>
        </button>
      ))}
    </section>
  );
}

function LabDialog({ tool, onClose, onLog }) {
  const actionClass = "cursor-pointer rounded-[9px] px-4 py-[11px] text-[12px] font-extrabold";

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
      <div role="dialog" aria-labelledby="lab-dialog-title" className="w-full max-w-[430px] rounded-[18px] bg-white p-6 shadow-xl">
        <div className="mb-[17px] flex items-center justify-between">
          <span className="grid size-[52px] place-items-center rounded-[15px] bg-[#EAF1FF] text-[27px]" aria-hidden="true">{tool.emoji}</span>
          <button type="button" autoFocus aria-label="إغلاق" onClick={onClose} className="size-[34px] cursor-pointer rounded-[9px] border border-[#dce3ed] text-xl text-slate-500 hover:bg-slate-50">
            ×
          </button>
        </div>
        <span className="text-xs font-bold text-[#2459DB]">{tool.tag}</span>
        <h2 id="lab-dialog-title" className="my-[7px] text-xl font-bold">{tool.title}</h2>
        <p className="text-xs leading-loose text-slate-500">{tool.subtitle}</p>
        <p className="text-xs leading-loose text-slate-500">الوقت المتوقع: {tool.time}</p>
        <div className="mt-5 flex gap-[9px]">
          <button type="button" onClick={onLog} className={actionClass + " flex-1 bg-[#2459DB] text-white hover:bg-[#1D46AD]"}>
            تسجيل تجربة
          </button>
          <button type="button" onClick={onClose} className={actionClass + " border border-[#dce3ed] text-slate-500 hover:bg-slate-50"}>
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}

export default function KnowledgeLab() {
  const [studioData, setStudioData] = useState(readStudioData);
  const [searchParams] = useSearchParams();
  const [selectedTool, setSelectedTool] = useState(() =>
    studioCatalog.find((tool) => tool.id === searchParams.get("view")) || null
  );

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

  function recordSelectedTool() {
    logStudio(selectedTool.id);
    setSelectedTool(null);
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#E8EDF6] font-[Noto_Sans_Arabic,Arial,sans-serif] text-[#142847]">
      <main className="madarik-page">
        <header className="mb-[19px]">
          <div className="mb-2 text-[12px] font-extrabold text-[#2459DB]">مَدارك / مساحة الابتكار</div>
          <h1 className="mb-2 text-[25px] font-black">مختبر مَدارك</h1>
          <p className="text-xs leading-loose text-slate-500">
            تجارب تفاعلية مستقلة عن أدوات الدراسة التقليدية؛ اختر ما تريد تجربته.
          </p>
        </header>

        <LabBanner onStart={() => setSelectedTool(studioCatalog[0])} />
        <LabStats completed={completed} total={total} questions={studioData.questions.length} />
        <LabTools countFor={studioCount} onSelect={setSelectedTool} />

        <div className="mt-5 rounded-[13px] border border-[#d5e2f5] bg-[#EAF1FF] px-4 py-[13px] text-[12px] leading-loose text-[#52657e]">
          هذه أمثلة تعليمية صُممت لاختبار فكرة كل ميزة.
          لا توجد مشاركة عامة أو نموذج ذكاء اصطناعي متصل أو تقييم وزاري رسمي.
        </div>
      </main>

      {selectedTool && <LabDialog tool={selectedTool} onClose={() => setSelectedTool(null)} onLog={recordSelectedTool} />}
    </div>
  );
}
