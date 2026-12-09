import { useState } from "react";

export default function DevelopmentRoadmap() {
  const [featureName, setFeatureName] = useState("");
  const [features, setFeatures] = useState([
    { name: "غرف دراسة جماعية", votes: 86 },
    { name: "مؤقت بومودورو", votes: 72 },
    { name: "الدراسة دون اتصال", votes: 61 },
    { name: "مسابقات بين الطلاب", votes: 45 },
  ]);

  function vote(index) {
    const updatedFeatures = [...features];
    const feature = features[index];
    updatedFeatures[index] = { ...feature, votes: feature.votes + 1 };
    setFeatures(updatedFeatures);
  }

  function addFeature(e) {
    e.preventDefault();
    if (featureName.trim() === "") {
      return;
    }
    setFeatures([...features, { name: featureName, votes: 0 }]);
    setFeatureName("");
  }

  return (
    <main className="madarik-page mt-40 p-6">
      <h1 className="text-2xl font-bold">تطوير مدارك</h1>
      <p className="madarik-muted mb-6">
        اقترح ميزة لمدارك أو صوّت للميزة التي تود استخدامها.
      </p>

      <div className="grid grid-cols-3 gap-4 mb-5">
        <div className="madarik-panel border p-4">ميزات أُطلقت: 12</div>
        <div className="madarik-panel border p-4">قيد التطوير: 4</div>
        <div className="madarik-panel border p-4">
          المقترحات: <span id="proposal-count">{features.length}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="madarik-panel border p-4">
          <h2 className="font-bold mb-4">الميزات المقترحة</h2>

          <div id="features">
            {features.map((feature, index) => (
              <div key={index} className="border p-3 mb-3">
                <h3 className="font-bold">{feature.name}</h3>
                <p>
                  عدد الأصوات: <span>{feature.votes}</span>
                </p>
                <button
                  onClick={() => vote(index)}
                  className="madarik-action p-2 mt-2"
                >
                  صوّت لهذه الميزة
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="madarik-panel border p-4 mb-4">
            <h2 className="font-bold mb-3">حالات التطوير</h2>
            <p className="mb-2">مقترحة</p>
            <p className="madarik-accent mb-2">قيد التصويت</p>
            <p className="madarik-warning mb-2">قيد التطوير</p>
            <p className="madarik-success">تم الإطلاق</p>
          </div>

          <form onSubmit={addFeature} className="madarik-panel border p-4">
            <h2 className="font-bold mb-3">اقترح ميزة جديدة</h2>
            <input
              className="border p-2 w-full mb-3"
              id="feature-name"
              placeholder="اسم الميزة"
              value={featureName}
              onChange={(e) => setFeatureName(e.target.value)}
              required
            />

            <button type="submit" className="madarik-action p-2 w-full">
              إضافة الميزة
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
