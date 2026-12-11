import { useEffect, useState } from "react";

const pendingStatus = "بانتظار المراجعة";
const fieldClasses = "w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 text-[#1E293B] placeholder:text-[#52647A]";
const buttonClasses = "rounded-lg bg-[#2459DB] px-3 py-2 font-medium text-white hover:bg-[#1D46AD]";

export default function AdminDashboard() {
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

    fetch(import.meta.env.BASE_URL + "mock/admin-content.json")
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

  const questionCount = canEdit ? initialData.questionCount + items.length - initialData.items.length : 0;
  const pendingCount = items.filter((item) => item.status === pendingStatus).length;
  const visibleItems = items.filter((item) => {
    const matchesStatus = statusFilter === "" || item.status === statusFilter;
    const itemText = [item.name, item.type, item.topic].join(" ").toLowerCase();
    return matchesStatus && itemText.includes(search.trim().toLowerCase());
  });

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
        <p className="text-sm font-bold text-[#2459DB]">مساحة المشرف</p>
        <h1 className="mt-1">لوحة الإدارة</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#52647A]">راجع المحتوى التجريبي، وابحث في العناصر وحالاتها.</p>
      </header>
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
          <section className="rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm">
            <h2 className="font-bold text-[#142847]">خطوات مراجعة المحتوى</h2>
            <ol className="mt-2 list-decimal space-y-2 ps-5 text-sm text-[#52647A]">
              <li>اختَر «بانتظار المراجعة» من فلتر الحالة.</li>
              <li>راجع عنوان العنصر والموضوع الظاهر تحته.</li>
              <li>اضغط «نشر» حتى تتغيّر حالة العنصر وتتحدّث العدادات.</li>
            </ol>
          </section>
          
        </div>
      </div>
      <p className="mt-4 text-sm text-[#52647A]">بيانات تجريبية تعود لقيمها الأولى عند تحديث الصفحة.</p>
    </main>
  );
}
