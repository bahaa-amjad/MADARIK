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
    <main className="madarik-page mt-40 p-6">
      <h1 className="text-2xl font-bold">لوحة إدارة مدارك</h1>

      <p className="madarik-muted mb-6">راجع المحتوى المنشور وأضف أسئلة للمراجعة.</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="madarik-panel border p-4">المواد: 3</div>

        <div className="madarik-panel border p-4">
          الأسئلة: <span id="question-count">{questionCount}</span>
        </div>

        <div className="madarik-panel border p-4">ملخصات للمراجعة: 6</div>

        <div className="madarik-panel border p-4">الدول: 2</div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        <div className="madarik-panel border p-4">
          <h2 className="font-bold mb-4">إدارة المحتوى</h2>

          <table className="w-full text-right">
            <thead>
              <tr>
                <th className="border p-2">العنصر</th>
                <th className="border p-2">النوع</th>
                <th className="border p-2">الحالة</th>
              </tr>
            </thead>

            <tbody id="items">
              {items.map((item, index) => (
                <tr key={index}>
                  <td className="border p-2">
                    {item.name}
                    <div>{item.topic}</div>
                  </td>

                  <td className="border p-2">{item.type}</td>

                  <td className="border p-2">
                    <span className={item.status === "بانتظار المراجعة" ? "madarik-warning" : "madarik-success"}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form onSubmit={addQuestion} className="madarik-panel border p-4">
          <h2 className="font-bold mb-4">إضافة سؤال جديد</h2>

          <label htmlFor="subject">المادة</label>

          <select
            id="subject"
            className="border p-2 w-full mb-4"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option>الرياضيات</option>
            <option>الفيزياء</option>
          </select>

          <label htmlFor="question">عنوان السؤال</label>

          <input
            id="question"
            className="border p-2 w-full mb-4"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />

          <label htmlFor="topic">الموضوع / الوحدة</label>

          <input
            id="topic"
            className="border p-2 w-full mb-4"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />

          <button type="submit" className="madarik-action p-2 w-full">
            أضف السؤال للمراجعة
          </button>
        </form>
      </div>

      <p className="text-sm madarik-muted mt-4">
        البيانات تجريبية ولا تحفظ بعد تحديث الصفحة.
      </p>
    </main>
  );
}
