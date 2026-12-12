import { useEffect, useState } from "react";
import { Link } from "react-router";
import { readPageControls, savePageControls } from "../services/pageControls.js";

const pendingStatus = "بانتظار المراجعة";
const fieldClasses = "w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 text-[#1E293B] placeholder:text-[#52647A]";
const buttonClasses = "rounded-lg bg-[#2459DB] px-3 py-2 font-medium text-white hover:bg-[#1D46AD]";

function PageSwitch({ name, label, description, settings, onToggle }) {
  const enabled = settings[name];

  return (
    <div className="flex items-center justify-between gap-3 border-t border-[#D2DCEA] py-3">
      <div className="min-w-0">
        <p id={name + "-label"} className="font-bold text-[#142847]">{label}</p>
        <p className="mt-1 text-sm text-[#52647A]">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-labelledby={name + "-label"}
        onClick={() => onToggle(name)}
        className={enabled
          ? "shrink-0 rounded-lg border border-[#2459DB] bg-[#EAF1FF] px-3 py-2 text-sm font-bold text-[#2459DB]"
          : "shrink-0 rounded-lg border border-[#D2DCEA] bg-[#F5F7FB] px-3 py-2 text-sm font-bold text-[#52647A]"}
      >
        {enabled ? "مفعّل" : "موقوف"}
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  const [settings, setSettings] = useState(readPageControls);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [announcement, setAnnouncement] = useState(settings.scholarshipAnnouncement);
  const [proposalNames, setProposalNames] = useState(null);
  const [proposalError, setProposalError] = useState("");
  const [subject, setSubject] = useState("الرياضيات");
  const [question, setQuestion] = useState("");
  const [topic, setTopic] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [feedback, setFeedback] = useState("");
  const [items, setItems] = useState([]);
  const [initialData, setInitialData] = useState(null);
  const [error, setError] = useState("");
  const canEdit = initialData !== null;

  useEffect(() => {
    let active = true;

    fetch(import.meta.env.BASE_URL + "mock/admin-content.txt")
      .then((response) => {
        if (!response.ok) throw new Error("تعذّر تحميل محتوى لوحة الإدارة.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data?.items) || !Number.isFinite(data.questionCount)) {
          throw new Error("تعذّر تحميل محتوى لوحة الإدارة.");
        }
        if (active) {
          setItems(data.items);
          setInitialData(data);
        }
      })
      .catch(() => {
        if (active) setError("تعذّر تحميل محتوى لوحة الإدارة.");
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    fetch(import.meta.env.BASE_URL + "mock/roadmap.txt")
      .then((response) => {
        if (!response.ok) throw new Error("تعذّر تحميل المقترحات.");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data?.features)) throw new Error("تعذّر تحميل المقترحات.");
        if (active) setProposalNames(data.features.map((feature) => feature.name));
      })
      .catch(() => {
        if (active) setProposalError("تعذّر تحميل المقترحات.");
      });

    return () => {
      active = false;
    };
  }, []);

  const questionCount = canEdit ? initialData.questionCount + items.length - initialData.items.length : 0;
  const pendingCount = items.filter((item) => item.status === pendingStatus).length;
  const visibleItems = items.filter((item) => {
    const matchesStatus = statusFilter === "" || item.status === statusFilter;
    const itemText = [item.name, item.type, item.topic].join(" ").toLowerCase();
    return matchesStatus && itemText.includes(search.trim().toLowerCase());
  });

  function updateSetting(name, value) {
    const updated = { ...settings, [name]: value };
    if (savePageControls(updated)) {
      setSettings(updated);
      setSettingsMessage("تم حفظ إعدادات الصفحة.");
    } else {
      setSettingsMessage("تعذّر حفظ الإعدادات في هذا المتصفح.");
    }
  }

  function toggleSetting(name) {
    updateSetting(name, !settings[name]);
  }

  function saveAnnouncement(event) {
    event.preventDefault();
    updateSetting("scholarshipAnnouncement", announcement.trim());
  }

  const enabledCount = [settings.scholarshipFilters, settings.roadmapVoting, settings.roadmapSuggestions].filter(Boolean).length;

  function addQuestion(e) {
    e.preventDefault();

    if (!canEdit) return;

    if (question.trim() === "" || topic.trim() === "") {
      setFeedback("اكتب عنوان السؤال والموضوع قبل الإضافة.");
      return;
    }

    const newQuestion = {
      id: Math.max(0, ...items.map((item) => item.id)) + 1,
      name: question.trim(),
      type: "سؤال - " + subject,
      status: pendingStatus,
      topic: topic.trim(),
    };

    setItems([...items, newQuestion]);
    setSearch("");
    setStatusFilter(pendingStatus);
    setQuestion("");
    setTopic("");
    setFeedback("تمت إضافة السؤال لقائمة المراجعة.");
  }

  function publishItem(itemToPublish) {
    setItems(items.map((item) =>
      item.id === itemToPublish.id ? { ...item, status: "منشور" } : item
    ));
    setFeedback("تم النشر: " + itemToPublish.name);
  }

  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <h1>لوحة إدارة مدارك</h1>
        <p className="mt-1 text-sm text-[#52647A]">تحكّم بالخيارات الظاهرة للطلاب، وراجع المحتوى عند الحاجة.</p>
      </header>
      <section aria-labelledby="controls-title" className="mb-5 overflow-hidden rounded-2xl border border-[#D2DCEA] bg-white shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#D2DCEA] bg-[#EAF1FF] p-5">
          <div>
            <h2 id="controls-title">التحكم بالصفحات</h2>
            <p className="mt-1 text-sm text-[#52647A]">الإعدادات التجريبية تُحفظ في هذا المتصفح.</p>
          </div>
          <p className="rounded-full bg-white px-3 py-1 text-sm font-bold text-[#2459DB]">{enabledCount} من 3 مفعّلة</p>
        </div>
        <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
          <section className="rounded-xl border border-[#D2DCEA] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3>المنح الدراسية</h3>
              <Link to="/react/scholarships" className="text-sm font-medium text-[#2459DB] underline">فتح الصفحة</Link>
            </div>
            <PageSwitch name="scholarshipFilters" label="خيارات البحث الإضافية" description="إظهار لوحة الفلاتر بجانب قائمة التخصصات." settings={settings} onToggle={toggleSetting} />
            <form onSubmit={saveAnnouncement} className="grid gap-2 border-t border-[#D2DCEA] pt-3">
              <label htmlFor="scholarship-announcement" className="font-bold">إعلان فوق المنح</label>
              <textarea id="scholarship-announcement" className={fieldClasses} rows={3} maxLength={240} value={announcement} onChange={(event) => setAnnouncement(event.target.value)} placeholder="اكتب نص الإعلان" />
              <p className="text-sm text-[#52647A]">لحذف الإعلان، امسح النص واضغط حفظ.</p>
              <button type="submit" className={buttonClasses + " justify-self-start"}>حفظ الإعلان</button>
            </form>
          </section>
          <section className="rounded-xl border border-[#D2DCEA] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3>خارطة التطوير</h3>
              <Link to="/react/development-roadmap" className="text-sm font-medium text-[#2459DB] underline">فتح الصفحة</Link>
            </div>
            <PageSwitch name="roadmapVoting" label="التصويت على المقترحات" description="إظهار زر التصويت في بطاقات الميزات." settings={settings} onToggle={toggleSetting} />
            <PageSwitch name="roadmapSuggestions" label="استقبال مقترحات جديدة" description="إظهار نموذج إضافة ميزة جديدة." settings={settings} onToggle={toggleSetting} />
            <div className="grid gap-2 border-t border-[#D2DCEA] pt-3">
              <label htmlFor="pinned-proposal" className="font-bold">تثبيت مقترح</label>
              <select id="pinned-proposal" className={fieldClasses}
                value={proposalNames?.includes(settings.pinnedProposal) ? settings.pinnedProposal : ""}
                onChange={(event) => updateSetting("pinnedProposal", event.target.value)}
                disabled={proposalNames === null}
              >
                <option value="">بدون تثبيت</option>
                {proposalNames?.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
              <p className="text-sm text-[#52647A]">{proposalError || (proposalNames ? "اختَر مقترحًا من القائمة ليظهر أولًا." : "جاري تحميل المقترحات...")}</p>
            </div>
          </section>
        </div>
        <p role="status" className="px-5 pb-3 text-sm text-[#52647A]">{settingsMessage}</p>
      </section>

      <details className="rounded-2xl border border-[#D2DCEA] bg-white p-4 shadow-sm md:p-5">
        <summary className="cursor-pointer font-bold text-[#142847]">مراجعة المحتوى التجريبي</summary>
        <div className="mt-4">
          <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { label: "إجمالي الأسئلة التجريبي", count: questionCount, id: "question-count" },
              { label: "بانتظار المراجعة", count: pendingCount, id: "pending-count" },
              { label: "منشور في القائمة", count: items.filter((item) => item.status === "منشور").length, id: "published-count" },
              { label: "عناصر المحتوى المعروضة", count: items.length, id: "content-count" },
            ].map(({ label, count, id }) => (
              <div key={id} className="rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm">
                <p className="text-sm text-[#52647A]">{label}</p>
                <p id={id} className="mt-1 text-2xl font-bold text-[#142847]">{canEdit ? count : "—"}</p>
              </div>
            ))}
          </div>

          <p role="status" className="mb-3 text-sm font-medium text-[#142847]">{feedback}</p>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
            <section className="min-w-0 rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm lg:col-span-2">
              <h2 className="mb-1 text-lg font-bold text-[#142847]">إدارة المحتوى</h2>
              <p className="mb-3 text-sm text-[#52647A]">عيّنة تجريبية من المواد والأسئلة والملخصات والمناهج.</p>
              <div className="mb-3 grid gap-3 sm:grid-cols-2">
                <label className="text-sm">
                  البحث في المحتوى
                  <input className={fieldClasses} type="search" placeholder="اسم العنصر أو الموضوع" value={search} onChange={(e) => setSearch(e.target.value)} />
                </label>
                <label className="text-sm">
                  الحالة
                  <select className={fieldClasses} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                    <option value="">كل الحالات</option>
                    <option>{pendingStatus}</option>
                    <option>منشور</option>
                    <option>مفعل</option>
                  </select>
                </label>
              </div>
              {canEdit ? (
                <p className="mb-2 text-sm text-[#52647A]">النتائج: {visibleItems.length} من {items.length}</p>
              ) : (
                <p role={error ? "alert" : "status"} className="mb-2 text-sm text-[#52647A]">
                  {error || "جاري تحميل المحتوى..."}
                </p>
              )}

              <div className="overflow-x-auto rounded-lg border border-[#D2DCEA]">
                <table className="w-full min-w-[460px] text-right text-sm">
                  <thead className="bg-[#EAF1FF] text-[#142847]">
                    <tr>
                      <th scope="col" className="p-3">العنصر</th>
                      <th scope="col" className="p-3">النوع</th>
                      <th scope="col" className="p-3">الحالة</th>
                      <th scope="col" className="p-3">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody id="items">
                    {visibleItems.map((item) => (
                      <tr key={item.id} className="border-t border-[#D2DCEA]">
                        <td className="p-3 font-medium">
                          {item.name}
                          {item.topic && <p className="text-xs text-[#52647A]">{item.topic}</p>}
                        </td>
                        <td className="p-3">{item.type}</td>
                        <td className="p-3">
                          <span className={item.status === pendingStatus ? "text-[#92400E]" : "text-[#166534]"}>
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3">
                          {item.status === pendingStatus ? (
                            <button type="button" className={buttonClasses} onClick={() => publishItem(item)}>
                              نشر
                            </button>
                          ) : "—"}
                        </td>
                      </tr>
                    ))}
                    {canEdit && visibleItems.length === 0 && (
                      <tr className="border-t border-[#D2DCEA]">
                        <td colSpan="4" className="p-5 text-center text-[#52647A]">ما في عناصر مطابقة للبحث أو الفلتر.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="grid gap-4">
              <form onSubmit={addQuestion} className="grid gap-3 rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm">
                <h2 className="text-lg font-bold text-[#142847]">إضافة سؤال جديد</h2>
                <label htmlFor="subject" className="text-sm">المادة</label>
                <select id="subject" className={fieldClasses} value={subject} onChange={(e) => setSubject(e.target.value)}>
                  <option>الرياضيات</option>
                  <option>الفيزياء</option>
                </select>

                <label htmlFor="question" className="text-sm">عنوان السؤال</label>
                <input id="question" className={fieldClasses} value={question} onChange={(e) => setQuestion(e.target.value)} required />

                <label htmlFor="topic" className="text-sm">الموضوع / الوحدة</label>
                <input id="topic" className={fieldClasses} value={topic} onChange={(e) => setTopic(e.target.value)} required />

                <button type="submit" disabled={!canEdit} className={buttonClasses + " disabled:opacity-50"}>أضف السؤال للمراجعة</button>
              </form>
            </div>
          </div>
          <p className="mt-4 text-sm text-[#52647A]">تغييرات جدول المراجعة التجريبي تعود لقيمها الأولى عند تحديث الصفحة.</p>
        </div>
      </details>
    </main>
  );
}
