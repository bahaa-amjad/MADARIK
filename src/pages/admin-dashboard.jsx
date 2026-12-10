import { useState } from "react";

const initialQuestionCount = 248;
const initialItems = [
  { name: "الرياضيات", type: "مادة", status: "منشور" },
  { name: "الفيزياء", type: "مادة", status: "منشور" },
  { name: "نموذج الاشتقاق", type: "سؤال", status: "منشور" },
  { name: "ملخص التفاضل", type: "ملخص", status: "بانتظار المراجعة" },
  { name: "دولة مصر", type: "منهاج", status: "مفعل" },
];

export default function AdminDashboard() {
  const [subject, setSubject] = useState("الرياضيات");
  const [question, setQuestion] = useState("");
  const [topic, setTopic] = useState("");

  const [items, setItems] = useState(initialItems);
  const addedQuestions = items.length - initialItems.length;
  const questionCount = initialQuestionCount + addedQuestions;

  function addQuestion(e) {
    e.preventDefault();

    if (question.trim() === "" || topic.trim() === "") {
      return;
    }

    const newQuestion = {
      name: question,
      type: "سؤال - " + subject,
      status: "بانتظار المراجعة",
      topic,
    };

    setItems([...items, newQuestion]);

    setQuestion("");
    setTopic("");
  }

  return (
    <main className="bg-[#E8EDF6] text-[#1E293B] [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[#2459DB] mt-40 p-6">
      <h1 className="text-[#142847] text-2xl font-bold">لوحة إدارة مدارك</h1>

      <p className="text-[#52647A] mb-6">راجع المحتوى المنشور وأضف أسئلة للمراجعة.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white border border-[#D2DCEA] p-4">المواد: 3</div>

        <div className="bg-white border border-[#D2DCEA] p-4">
          الأسئلة: <span id="question-count">{questionCount}</span>
        </div>

        <div className="bg-white border border-[#D2DCEA] p-4">ملخصات للمراجعة: 6</div>

        <div className="bg-white border border-[#D2DCEA] p-4">الدول: 2</div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        <div className="bg-white border border-[#D2DCEA] p-4">
          <h2 className="text-[#142847] font-bold mb-4">إدارة المحتوى</h2>

          <table className="w-full text-right">
            <thead className="bg-[#EAF1FF] text-[#142847]">
              <tr>
                <th className="border border-[#D2DCEA] p-2">العنصر</th>
                <th className="border border-[#D2DCEA] p-2">النوع</th>
                <th className="border border-[#D2DCEA] p-2">الحالة</th>
              </tr>
            </thead>

            <tbody id="items">
              {items.map((item, index) => (
                <tr key={index}>
                  <td className="border border-[#D2DCEA] p-2">
                    {item.name}
                    <div>{item.topic}</div>
                  </td>

                  <td className="border border-[#D2DCEA] p-2">{item.type}</td>

                  <td className="border border-[#D2DCEA] p-2">
                    <span className={item.status === "بانتظار المراجعة" ? "text-[#92400E]" : "text-[#166534]"}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={addQuestion} className="bg-white border border-[#D2DCEA] p-4">
          <h2 className="text-[#142847] font-bold mb-4">إضافة سؤال جديد</h2>

          <label htmlFor="subject">المادة</label>

          <select
            id="subject"
            className="bg-white text-[#1E293B] placeholder:text-[#52647A] border border-[#D2DCEA] p-2 w-full mb-4"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option>الرياضيات</option>
            <option>الفيزياء</option>
          </select>

          <label htmlFor="question">عنوان السؤال</label>

          <input
            id="question"
            className="bg-white text-[#1E293B] placeholder:text-[#52647A] border border-[#D2DCEA] p-2 w-full mb-4"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />

          <label htmlFor="topic">الموضوع / الوحدة</label>

          <input
            id="topic"
            className="bg-white text-[#1E293B] placeholder:text-[#52647A] border border-[#D2DCEA] p-2 w-full mb-4"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />

          <button type="submit" className="bg-[#2459DB] text-white hover:bg-[#1D46AD] p-2 w-full">
            أضف السؤال للمراجعة
          </button>
        </form>
      </div>

      <p className="text-sm text-[#52647A] mt-4">
        البيانات تجريبية ولا تحفظ بعد تحديث الصفحة.
      </p>
    </main>
  );
}
