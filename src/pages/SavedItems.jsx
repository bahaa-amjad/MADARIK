import { useState } from "react";
import { usePageMock } from "../hooks/usePageMock.js";
import { showNoResults } from "../../show-no-results.js";

const kindLabels = {
    subject: "مادة",
    unit: "وحدة",
    papers: "أسئلة السنوات",
    summaries: "ملخصات",
    question: "سؤال",
};

const baseUrl = import.meta.env.BASE_URL;
const subjectsUrl = baseUrl + "react/subjects";
const searchUrl = baseUrl + "curriculum-search.html";
const featureKey = "m-features-v1";

const savedDefaults = {
    subjects: ["رياضيات", "فيزياء", "كيمياء", "العلوم الحياتية",
        "اللغة العربية", "اللغة الإنجليزية", "التربية الإسلامية", "تكنولوجيا المعلومات"],
};

const cardClass = "rounded-[20px] border border-[color:var(--saved-line)] bg-[var(--saved-panel)]";
const buttonClass = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--saved-accent-soft)] px-4 py-2 text-sm font-bold text-[color:var(--saved-accent)] hover:underline";
const inputClass = "w-full rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-4 py-3 text-sm focus:border-[#2459db]! focus:outline-none";
const notesKey = "m-depth-work";
const openClass = "w-fit rounded-xl bg-[var(--saved-accent-soft)] px-4 py-2 text-sm font-bold text-[color:var(--saved-accent)] hover:underline";

function readText(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch {
        return fallback;
    }
}

function readObject(key) {
    try {
        const data = JSON.parse(readText(key, "{}"));
        return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch {
        return {};
    }
}

function saveObject(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch {
        return false;
    }
}

function ReviewNotes() {
    const [notes, setNotes] = useState(() => readObject(notesKey).saved || {});
    const [failed, setFailed] = useState(false);

    function updateNotes(name, value) {
        const work = readObject(notesKey);
        work.saved = { ...work.saved, [name]: value };
        setNotes(work.saved);
        setFailed(!saveObject(notesKey, work));
    }

    return (
        <section className={cardClass + " p-4 sm:p-5"}>
            <h2 className="mb-3 text-lg font-bold">هدفي وملاحظاتي</h2>
            <label htmlFor="saved-goal" className="mb-1 block text-sm">هدفي لهذا الأسبوع</label>
            <input id="saved-goal" value={notes.goal || ""} onChange={(event) => updateNotes("goal", event.target.value)} maxLength={130} placeholder="مثال: أراجع 3 عناصر" className={inputClass} />
            <label htmlFor="saved-note" className="mb-1 mt-3 block text-sm">ملاحظاتي</label>
            <textarea id="saved-note" value={notes.note || ""} onChange={(event) => updateNotes("note", event.target.value)} maxLength={600} rows={4} className={inputClass} />
            {failed && <p role="status" className="mt-2 text-sm text-red-600">تعذّر حفظ الملاحظة.</p>}
            <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={buttonClass} onClick={showNoResults}>تصدير المحفوظات</button>
                <a href={searchUrl} className={buttonClass}>بحث عن درس</a>
            </div>
        </section>
    );
}

function SavedItem({ item, onRemove }) {
    const details = [item.subject, kindLabels[item.kind] || "مصدر"].filter(Boolean);
    const date = new Date(item.added);
    if (item.added && !Number.isNaN(date.getTime())) details.push(date.toLocaleDateString("ar-PS"));

    return (
        <li className="border-b border-[color:var(--saved-line)] py-4 last:border-b-0">
            <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--saved-accent-soft)] text-lg text-[color:var(--saved-accent)]">▤</span>
                <div className="min-w-0 flex-1 basis-36">
                    <h3 className="break-words font-bold">{item.title}</h3>
                    <p className="mt-1 break-words text-sm text-[color:var(--saved-muted)]">{details.join(" · ")}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {item.kind === "subject" ? (
                        <a className={openClass} href={subjectsUrl}>فتح</a>
                    ) : (
                        <button className={openClass} type="button" onClick={showNoResults}>فتح</button>
                    )}
                    <button type="button" className="cursor-pointer rounded-xl border border-[color:var(--saved-line)] px-4 py-2 text-sm font-bold hover:bg-[var(--saved-soft)]" onClick={() => onRemove(item)}>
                        إزالة
                    </button>
                </div>
            </div>
        </li>
    );
}

export default function SavedItemsPage() {
    const mockData = usePageMock("saved-items", savedDefaults);
    const [data, setData] = useState(() => readObject(featureKey));
    const [selected, setSelected] = useState("");
    const [removeFailed, setRemoveFailed] = useState(false);
    const dark = readText("m-theme", "light") === "dark";
    const currentSubject = readText("m-selected-subject", "رياضيات");
    const bookmarks = Array.isArray(data.bookmarks)
        ? data.bookmarks.filter((item) => item && typeof item.title === "string")
        : [];
    const attempts = Array.isArray(data.attempts) ? data.attempts : [];
    const stats = [
        ["عنصر محفوظ", bookmarks.length],
        ["من المادة الحالية", bookmarks.filter((item) => item.subject === currentSubject).length],
        ["إجابات للمراجعة", attempts.filter((attempt) => attempt?.correct === false).length],
    ];

    const subjectNames = Array.isArray(mockData?.subjects) ? mockData.subjects : savedDefaults.subjects;
    const filters = ["", ...subjectNames];
    const extraSubjects = bookmarks.map((item) => item.subject).concat(selected);
    for (const subject of extraSubjects) {
        if (subject && !filters.includes(subject)) filters.push(subject);
    }

    const visibleItems = bookmarks.filter((item) => !selected || item.subject === selected);

    function chooseSubject(subject) {
        setSelected(subject);
        if (subject && !bookmarks.some((item) => item.subject === subject)) showNoResults();
    }

    function removeBookmark(item) {
        const stored = readObject(featureKey);
        if (!Array.isArray(stored.bookmarks)) {
            setRemoveFailed(true);
            return;
        }
        const index = stored.bookmarks.findIndex((saved) =>
            item.id != null ? saved?.id === item.id : JSON.stringify(saved) === JSON.stringify(item)
        );
        if (index >= 0) stored.bookmarks.splice(index, 1);
        const saved = saveObject(featureKey, stored);
        setRemoveFailed(!saved);
        if (saved) setData(stored);
    }

    const colors = {
        "--saved-page": dark ? "#121a28" : "#f2f5fb",
        "--saved-panel": dark ? "#192538" : "#fff",
        "--saved-soft": dark ? "#1f3046" : "#f4f7fc",
        "--saved-line": dark ? "#34455e" : "#e2e9f5",
        "--saved-ink": dark ? "#f0f5ff" : "#142847",
        "--saved-muted": dark ? "#b3c3da" : "#617695",
        "--saved-accent": dark ? "#a6c2ff" : "#2459db",
        "--saved-accent-soft": dark ? "#263d62" : "#e9f0ff",
        colorScheme: dark ? "dark" : "light",
    };

    return (
        <main className="madarik-page min-h-screen bg-[var(--saved-page)] text-[color:var(--saved-ink)]" style={colors}>
            <div className="mx-auto max-w-[1600px]">
                <section className="mb-4 rounded-3xl bg-linear-to-bl from-[var(--saved-accent-soft)] to-[var(--saved-panel)] p-5 sm:p-6">
                    <h1 className="text-2xl font-extrabold">محفوظاتي</h1>
                    <p className="mt-2 text-sm text-[color:var(--saved-muted)]">اجمع مصادر دراستك وارجع إليها وقت المراجعة.</p>
                    <div className="mt-4 grid grid-cols-3 gap-2">
                        {stats.map(([label, count]) => (
                            <div key={label} className={cardClass + " p-2 text-center sm:p-4"}>
                                <strong className="block text-xl sm:text-2xl">{count}</strong>
                                <span className="text-xs text-[color:var(--saved-muted)]">{label}</span>
                            </div>
                        ))}
                    </div>
                </section>
                {removeFailed && <p role="status" className="mb-3">تعذّرت إزالة العنصر من المحفوظات.</p>}
                <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
                    <section className={cardClass + " p-4 sm:p-5"} aria-labelledby="saved-list-title">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <h2 id="saved-list-title" className="text-lg font-bold">المحتوى المحفوظ</h2>
                            <a href={subjectsUrl} className={buttonClass}>تصفّح المواد</a>
                        </div>
                        <div role="group" aria-label="تصفية المحفوظات حسب المادة" className="mb-4 flex flex-wrap gap-2">
                            {filters.map((subject) => (
                                <button key={subject} type="button" aria-pressed={selected === subject}
                                    className={buttonClass + " border border-[var(--saved-line)] aria-pressed:border-blue-500"}
                                    onClick={() => chooseSubject(subject)}>
                                    {subject || "كل المواد"}
                                </button>
                            ))}
                        </div>
                        {visibleItems.length ? (
                            <ul>
                                {visibleItems.map((item, index) => <SavedItem key={item.id ?? JSON.stringify(item) + index} item={item} onRemove={removeBookmark} />)}
                            </ul>
                        ) : (
                            <p role="status" className="rounded-2xl border border-dashed border-[var(--saved-line)] bg-[var(--saved-soft)] p-6 text-center">
                                {selected ? "ما في نتائج" : "محفوظاتك فارغة حاليًا"}
                            </p>
                        )}
                    </section>
                    <ReviewNotes />
                </div>
            </div>
        </main>
    );
}
