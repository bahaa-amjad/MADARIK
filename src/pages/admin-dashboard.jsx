import { useState } from "react";

const initialQuestionCount = 248;
const initialItems = [
  { id: 1, name: "الرياضيات", type: "مادة", status: "منشور" },
  { id: 2, name: "الفيزياء", type: "مادة", status: "منشور" },
  { id: 3, name: "نموذج الاشتقاق", type: "سؤال", status: "منشور" },
  { id: 4, name: "ملخص التفاضل", type: "ملخص", status: "بانتظار المراجعة" },
  { id: 5, name: "دولة مصر", type: "منهاج", status: "مفعل" },
];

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
  const [items, setItems] = useState(initialItems);

  const questionCount = initialQuestionCount + items.length - initialItems.length;
  const pendingCount = items.filter((item) => item.status === pendingStatus).length;
  const visibleItems = items.filter((item) => {
    const matchesStatus = statusFilter === "" || item.status === statusFilter;
    const itemText = [item.name, item.type, item.topic].join(" ").toLowerCase();
    return matchesStatus && itemText.includes(search.trim().toLowerCase());
  });

  function addQuestion(e) {
    e.preventDefault();

    if (question.trim() === "" || topic.trim() === "") {
      setFeedback("اكتب عنوان السؤال والموضوع قبل الإضافة.");
      return;
    }

    const newQuestion = {
      id: items.length + 1,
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
    <main className="mx-auto mt-20 max-w-7xl bg-[#E8EDF6] px-4 pb-8 text-[#1E293B] md:mt-40 md:px-6 [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#2459DB]">
      <div className="mb-5 rounded-xl bg-[#142847] p-5 text-white md:p-6">
        <h1 className="text-2xl font-bold">لوحة إدارة مدارك</h1>
        <p className="mt-2 text-sm text-[#EAF1FF]">ابحث في المحتوى، أضف أسئلة، وراجع العناصر قبل نشرها.</p>
      </div>

      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "إجمالي الأسئلة التجريبي", count: questionCount, id: "question-count" },
          { label: "بانتظار المراجعة", count: pendingCount, id: "pending-count" },
          { label: "منشور في القائمة", count: items.filter((item) => item.status === "منشور").length, id: "published-count" },
          { label: "عناصر المحتوى المعروضة", count: items.length, id: "content-count" },
        ].map(({ label, count, id }) => (
          <div key={id} className="rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm">
            <p className="text-sm text-[#52647A]">{label}</p>
            <p id={id} className="mt-1 text-2xl font-bold text-[#142847]">{count}</p>
          </div>
        ))}
      </div>

      <p role="status" className="mb-3 text-sm font-medium text-[#142847]">{feedback}</p>

      <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
        <section className="min-w-0 rounded-xl border border-[#D2DCEA] bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-lg font-bold text-[#142847]">إدارة المحتوى</h2>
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
          <p className="mb-2 text-sm text-[#52647A]">النتائج: {visibleItems.length} من {items.length}</p>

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
                {visibleItems.length === 0 && (
                  <tr className="border-t border-[#D2DCEA]">
                    <td colSpan="4" className="p-5 text-center text-[#52647A]">ما في عناصر مطابقة للبحث أو الفلتر.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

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

          <button type="submit" className={buttonClasses}>أضف السؤال للمراجعة</button>
        </form>
      </div>
      <p className="mt-4 text-sm text-[#52647A]">بيانات تجريبية تعود لقيمها الأولى عند تحديث الصفحة.</p>
    </main>
  );
}
