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

// أسماء المواد كما تظهر في صفحة موادي.
const savedDefaults = { subjects: [
    "رياضيات",
    "فيزياء",
    "كيمياء",
    "العلوم الحياتية",
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "تكنولوجيا المعلومات",
] };

const cardClass = "rounded-[20px] border border-[color:var(--saved-line)] bg-[var(--saved-panel)]";
const buttonClass = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--saved-accent-soft)] px-4 py-2 text-sm font-bold text-[color:var(--saved-accent)] hover:underline";
const inputClass = "w-full rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-4 py-3 text-sm focus:border-[color:var(--saved-accent)] focus:outline-none";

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
        if (data && typeof data === "object" && !Array.isArray(data)) {
            return data;
        }
        return {};
    } catch {
        return {};
    }
}

function saveText(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}

function saveObject(key, data) {
    return saveText(key, JSON.stringify(data));
}

function getBookmarks(data) {
    if (!Array.isArray(data.bookmarks)) return [];
    return data.bookmarks.filter((item) => item && typeof item.title === "string");
}

function bookmarkExportText(bookmarks) {
    let text = "محفوظاتي في مَدارك\n\n";
    if (bookmarks.length === 0) {
        return text + "لا توجد محفوظات بعد";
    }

    for (let index = 0; index < bookmarks.length; index++) {
        const item = bookmarks[index];
        if (index > 0) {
            text += "\n";
        }
        text += (index + 1) + ". " + item.title;
        if (item.subject) {
            text += " — " + item.subject;
        }
    }
    return text;
}

function downloadBookmarks(bookmarks) {
    const text = bookmarkExportText(bookmarks);
    // المتصفح ينشئ الملف في الذاكرة ثم يتيح تنزيله برابط مؤقت.
    const file = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "madarek-bookmarks.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function ReviewOverview({ bookmarks, attempts }) {
    const subject = readText("m-selected-subject", "رياضيات");
    const stats = [
        ["عنصر محفوظ", bookmarks.length],
        ["من المادة الحالية", bookmarks.filter((item) => item.subject === subject).length],
        ["إجابات للمراجعة", attempts.filter((attempt) => attempt && attempt.correct === false).length],
    ];

    return (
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
    );
}

function ReviewNotes({ bookmarks }) {
    const [notes, setNotes] = useState(() => readObject("m-depth-work").saved || {});
    const [failed, setFailed] = useState(false);

    function updateNotes(name, value) {
        const work = readObject("m-depth-work");
        const updated = work.saved || {};
        updated[name] = value;
        work.saved = updated;
        setNotes(updated);
        setFailed(!saveObject("m-depth-work", work));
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
                <button type="button" className={buttonClass} onClick={() => downloadBookmarks(bookmarks)}>تصدير المحفوظات</button>
                <a href={searchUrl} className={buttonClass}>بحث عن درس</a>
            </div>
        </section>
    );
}

function SavedItem({ item, onRemove }) {
    const date = new Date(item.added);
    let details = kindLabels[item.kind] || "مصدر";
    if (item.subject) {
        details = item.subject + " · " + details;
    }
    if (item.added && !Number.isNaN(date.getTime())) {
        details += " · " + date.toLocaleDateString("ar-PS");
    }
    const openClass = "w-fit rounded-xl bg-[var(--saved-accent-soft)] px-4 py-2 text-sm font-bold text-[color:var(--saved-accent)] hover:underline";
    let openAction = <button className={openClass} type="button" onClick={showNoResults}>فتح</button>;
    if (item.kind === "subject") {
        openAction = <a className={openClass} href={subjectsUrl}>فتح</a>;
    }

    return (
        <li className="border-b border-[color:var(--saved-line)] py-4 last:border-b-0">
            <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--saved-accent-soft)] text-lg text-[color:var(--saved-accent)]">▤</span>
                <div className="min-w-0 flex-1 basis-36">
                    <h3 className="break-words font-bold">{item.title}</h3>
                    <p className="mt-1 break-words text-sm text-[color:var(--saved-muted)]">{details}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {openAction}
                    <button type="button" className="cursor-pointer rounded-xl border border-[color:var(--saved-line)] px-4 py-2 text-sm font-bold hover:bg-[var(--saved-soft)]" onClick={() => onRemove(item)}>
                        إزالة
                    </button>
                </div>
            </div>
        </li>
    );
}

function SavedLibrary({ bookmarks, onRemove, subjectNames }) {
    const [selected, setSelected] = useState("");
    const filters = ["", ...subjectNames];
    for (const item of bookmarks) {
        if (item.subject && !filters.includes(item.subject)) filters.push(item.subject);
    }
    if (selected && !filters.includes(selected)) filters.push(selected);

    const visibleItems = bookmarks.filter((item) => !selected || item.subject === selected);

    function chooseSubject(subject) {
        setSelected(subject);
        if (subject && !bookmarks.some((item) => item.subject === subject)) {
            showNoResults();
        }
    }

    return (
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
                    {visibleItems.map((item, index) => <SavedItem key={item.id ?? JSON.stringify(item) + index} item={item} onRemove={onRemove} />)}
                </ul>
            ) : (
                <p role="status" className="rounded-2xl border border-dashed border-[var(--saved-line)] bg-[var(--saved-soft)] p-6 text-center">
                    {selected ? "ما في نتائج" : "محفوظاتك فارغة حاليًا"}
                </p>
            )}
        </section>
    );
}

function isSameBookmark(saved, item) {
    if (item.id != null) {
        return saved && saved.id === item.id;
    }

    // بعض العناصر القديمة ما إلها رقم، فنقارن بياناتها المحفوظة.
    return JSON.stringify(saved) === JSON.stringify(item);
}

const lightColors = {
    "--saved-page": "#f2f5fb",
    "--saved-panel": "#fff",
    "--saved-soft": "#f4f7fc",
    "--saved-line": "#e2e9f5",
    "--saved-ink": "#142847",
    "--saved-muted": "#617695",
    "--saved-accent": "#2459db",
    "--saved-accent-soft": "#e9f0ff",
};

const darkColors = {
    "--saved-page": "#121a28",
    "--saved-panel": "#192538",
    "--saved-soft": "#1f3046",
    "--saved-line": "#34455e",
    "--saved-ink": "#f0f5ff",
    "--saved-muted": "#b3c3da",
    "--saved-accent": "#a6c2ff",
    "--saved-accent-soft": "#263d62",
};

export default function SavedItemsPage() {
    const mockData = usePageMock("saved-items", savedDefaults);
    const subjectNames = mockData && Array.isArray(mockData.subjects) ? mockData.subjects : savedDefaults.subjects;
    const [data, setData] = useState(() => readObject(featureKey));
    const [message, setMessage] = useState("");
    const dark = readText("m-theme", "light") === "dark";
    const bookmarks = getBookmarks(data);
    const attempts = Array.isArray(data.attempts) ? data.attempts : [];

    function removeBookmark(item) {
        const stored = readObject(featureKey);
        if (Array.isArray(stored.bookmarks)) {
            const index = stored.bookmarks.findIndex((saved) => isSameBookmark(saved, item));
            if (index >= 0) stored.bookmarks.splice(index, 1);
            if (saveObject(featureKey, stored)) {
                setData(stored);
                setMessage("");
                return;
            }
        }
        setMessage("تعذّرت إزالة العنصر من المحفوظات.");
    }

    return (
        <main className="madarik-page min-h-screen bg-[var(--saved-page)] text-[color:var(--saved-ink)]" style={{ ...(dark ? darkColors : lightColors), colorScheme: dark ? "dark" : "light" }}>
            <div className="mx-auto max-w-[1600px]">
                <ReviewOverview bookmarks={bookmarks} attempts={attempts} />
                {message && <p role="status" className="mb-3">{message}</p>}
                <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
                    <SavedLibrary bookmarks={bookmarks} onRemove={removeBookmark} subjectNames={subjectNames} />
                    <ReviewNotes bookmarks={bookmarks} />
                </div>
            </div>
        </main>
    );
}
