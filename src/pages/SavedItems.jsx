import { useState } from "react";
import { getStudentInitials } from "../../student-name.js";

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
const subjectNames = [
    "رياضيات",
    "فيزياء",
    "كيمياء",
    "العلوم الحياتية",
    "اللغة العربية",
    "اللغة الإنجليزية",
    "التربية الإسلامية",
    "تكنولوجيا المعلومات",
];

const cardClass = "rounded-[20px] border border-[color:var(--saved-line)] bg-[var(--saved-panel)]";
const buttonClass = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--saved-accent-soft)] px-4 py-2 text-sm font-bold text-[color:var(--saved-accent)] hover:underline";
const inputClass = "w-full rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-4 py-3 text-sm focus:border-[color:var(--saved-accent)] focus:outline-none";

const steps = [
    "احفظ درسًا أو وحدة من موادي",
    "افتح عنصرًا محفوظًا لمراجعته",
    "صدّر قائمة المحفوظات أو نظّم مراجعتك",
];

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
    const bookmarks = [];
    if (Array.isArray(data.bookmarks)) {
        for (const item of data.bookmarks) {
            if (item && typeof item.title === "string") {
                bookmarks.push(item);
            }
        }
    }
    return bookmarks;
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
    const currentSubject = readText("m-selected-subject", "رياضيات");
    let currentSubjectCount = 0;
    let reviewCount = 0;

    for (const item of bookmarks) {
        if (item.subject === currentSubject) {
            currentSubjectCount++;
        }
    }
    for (const attempt of attempts) {
        if (attempt && attempt.correct === false) {
            reviewCount++;
        }
    }

    const counts = [
        [bookmarks.length, "عنصر محفوظ"],
        [currentSubjectCount, "من المادة الحالية"],
        [reviewCount, "إجابات للمراجعة"],
    ];
    const countCards = [];
    for (const [count, label] of counts) {
        countCards.push(
            <div key={label} className={cardClass + " flex min-h-26 flex-col items-center justify-center gap-2 px-2 py-4 text-center min-[950px]:min-h-[146px]"}>
                <strong className="text-2xl tabular-nums sm:text-3xl">{count}</strong>
                <span className="text-xs leading-relaxed text-[color:var(--saved-muted)] sm:text-sm">{label}</span>
            </div>
        );
    }

    return (
        <section aria-label="مكتبة المراجعة الشخصية" className="mb-[18px] grid gap-[18px] min-[950px]:grid-cols-[1.2fr_1fr]">
            <div className="flex items-start gap-4 rounded-[20px] border border-[color:var(--saved-line)] bg-linear-to-bl from-[var(--saved-accent-soft)] to-[var(--saved-panel)] p-5 sm:p-[26px]">
                <span aria-hidden="true" className="grid size-[56px] shrink-0 place-items-center rounded-2xl border border-[color:var(--saved-line)] bg-[var(--saved-panel)] text-2xl">🔖</span>
                <div className="min-w-0">
                    <h2 className="text-lg font-bold">مكتبة المراجعة الشخصية</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--saved-muted)]">حوّل المحفوظات من قائمة روابط إلى جلسة مراجعة منظمة، مع تصدير قائمة مصادر قابلة للاستخدام.</p>
                    <p className="mt-3 text-xs font-bold text-[color:var(--saved-accent)] sm:text-sm">المصادر تبدأ فارغة وتزداد حين تحفظ شيئًا.</p>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {countCards}
            </div>
        </section>
    );
}

function ReviewChecklist({ checks, onToggle }) {
    const options = [];
    for (let index = 0; index < steps.length; index++) {
        const step = steps[index];
        const checked = Boolean(checks[index]);
        let textClass = "";
        if (checked) {
            textClass = "text-[color:var(--saved-muted)] line-through";
        }

        options.push(
            <label key={step} className="flex min-h-[53px] cursor-pointer items-center gap-3 rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-4 py-3 text-sm">
                <input type="checkbox" checked={checked} onChange={() => onToggle(index)} className="size-4 accent-blue-600" />
                <span className={textClass}>{step}</span>
            </label>
        );
    }

    return <div className="grid gap-2.5">{options}</div>;
}

function readReviewNotes() {
    const saved = readObject("m-depth-work").saved || {};
    let checks = [];
    if (Array.isArray(saved.checks)) {
        checks = saved.checks;
    }
    return { checks, goal: saved.goal || "", note: saved.note || "" };
}

function ReviewTools({ bookmarks }) {
    const [notes, setNotes] = useState(readReviewNotes);
    let completed = 0;
    for (let index = 0; index < steps.length; index++) {
        if (notes.checks[index]) {
            completed++;
        }
    }

    function updateNotes(name, value) {
        const updated = { checks: notes.checks, goal: notes.goal, note: notes.note };
        updated[name] = value;
        setNotes(updated);

        const work = readObject("m-depth-work");
        work.saved = updated;
        saveObject("m-depth-work", work);
    }

    function toggleStep(index) {
        const checks = [];
        for (const checked of notes.checks) {
            checks.push(checked);
        }
        checks[index] = !checks[index];
        updateNotes("checks", checks);
    }

    return (
        <div className="mb-[18px] grid gap-[18px] min-[950px]:grid-cols-[1.25fr_1fr]">
            <section className={cardClass + " p-4 sm:p-[22px]"}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <h2 className="font-bold">خطوات استخدام الصفحة</h2>
                    <span className="rounded-lg bg-[var(--saved-soft)] px-3 py-1.5 text-sm font-bold text-[color:var(--saved-muted)]">{completed} / {steps.length} خطوة</span>
                </div>
                <p className="mb-4 mt-1 text-sm leading-relaxed text-[color:var(--saved-muted)]">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>

                <ReviewChecklist checks={notes.checks} onToggle={toggleStep} />

                <div className="mt-4 flex flex-wrap gap-2.5">
                    <a href={subjectsUrl} className={buttonClass}>فتح موادي <span aria-hidden="true" dir="ltr">‹</span></a>
                    <a href={searchUrl} className={buttonClass}>بحث عن درس <span aria-hidden="true" dir="ltr">‹</span></a>
                </div>

                <div className="mt-[18px] border-t border-[color:var(--saved-line)] pt-4">
                    <h3 className="font-bold">قائمة المراجعة</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--saved-muted)]">يمكن تصدير أسماء العناصر المحفوظة كملف نصي، أو العودة لحفظ المزيد.</p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                        <button type="button" onClick={() => downloadBookmarks(bookmarks)} className={buttonClass}>
                            <span aria-hidden="true">📥</span> تصدير المحفوظات
                        </button>
                        <a href={subjectsUrl} className="inline-flex min-h-10 items-center rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-panel)] px-4 py-2 text-sm font-bold hover:underline">إضافة مصدر جديد</a>
                    </div>
                </div>
            </section>

            <section className={cardClass + " p-4 sm:p-[22px]"}>
                <h2 className="font-bold">هدفي في هذا القسم</h2>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-[color:var(--saved-muted)]">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>
                <label htmlFor="saved-goal" className="mb-1 block text-sm text-[color:var(--saved-muted)]">هدفي لهذا الأسبوع</label>
                <input id="saved-goal" value={notes.goal} onChange={(event) => updateNotes("goal", event.target.value)} maxLength={130} placeholder="مثال: أراجع 3 عناصر" className={inputClass} />

                <label htmlFor="saved-note" className="mb-1 mt-4 block text-sm text-[color:var(--saved-muted)]">ملاحظاتي</label>
                <textarea id="saved-note" value={notes.note} onChange={(event) => updateNotes("note", event.target.value)} maxLength={600} rows={4} placeholder="اكتب ملاحظة قصيرة..." className={inputClass} />
                <p className="mt-3 text-sm leading-relaxed text-[color:var(--saved-muted)]">الملاحظات شخصية وتجريبية، لا تظهر للطلاب الآخرين.</p>
            </section>
        </div>
    );
}

function SavedItem({ item, onRemove }) {
    const [showMessage, setShowMessage] = useState(false);
    const date = new Date(item.added);
    let details = kindLabels[item.kind] || "مصدر";
    if (item.subject) {
        details = item.subject + " · " + details;
    }
    if (item.added && !Number.isNaN(date.getTime())) {
        details += " · " + date.toLocaleDateString("ar-PS");
    }
    const openClass = "w-fit rounded-xl bg-[var(--saved-accent-soft)] px-4 py-2 text-sm font-bold text-[color:var(--saved-accent)] hover:underline";
    let openAction = <button className={openClass} type="button" onClick={() => setShowMessage(true)}>فتح</button>;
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
            {showMessage && (
                <p role="status" className="mt-3 rounded-xl bg-[var(--saved-soft)] px-4 py-2 text-sm text-[color:var(--saved-ink)]">ما في نتائج</p>
            )}
        </li>
    );
}

function SavedLibrary({ bookmarks, onRemove }) {
    const [selectedSubject, setSelectedSubject] = useState("");
    const filters = [""];
    for (const subject of subjectNames) {
        filters.push(subject);
    }

    // نضيف المواد المحفوظة من المسارات الدراسية الأخرى أيضًا.
    for (const item of bookmarks) {
        if (item.subject && !filters.includes(item.subject)) {
            filters.push(item.subject);
        }
    }
    if (selectedSubject && !filters.includes(selectedSubject)) {
        filters.push(selectedSubject);
    }

    const filterButtons = [];
    for (const subject of filters) {
        filterButtons.push(
            <button
                key={subject}
                type="button"
                aria-pressed={selectedSubject === subject}
                className="cursor-pointer rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-3 py-2 text-sm font-bold hover:text-[color:var(--saved-accent)] aria-pressed:border-[color:var(--saved-accent)] aria-pressed:bg-[var(--saved-accent-soft)] aria-pressed:text-[color:var(--saved-accent)]"
                onClick={() => setSelectedSubject(subject)}
            >
                {subject || "كل المواد"}
            </button>
        );
    }

    const visibleItems = [];
    for (const item of bookmarks) {
        if (!selectedSubject || item.subject === selectedSubject) {
            let key = item.id;
            if (key == null) {
                key = JSON.stringify(item) + visibleItems.length;
            }
            visibleItems.push(<SavedItem key={key} item={item} onRemove={onRemove} />);
        }
    }

    return (
        <section aria-labelledby="saved-list-title" className={cardClass + " p-4 sm:p-[22px]"}>
            <h2 id="saved-list-title" className="mb-4 text-lg font-bold">المحتوى المحفوظ</h2>
            <div role="group" aria-label="تصفية المحفوظات حسب المادة" className="mb-4 flex flex-wrap gap-2">
                {filterButtons}
            </div>

            {visibleItems.length > 0 && <ul>{visibleItems}</ul>}
            {visibleItems.length === 0 && selectedSubject && (
                <p role="status" className="rounded-2xl border border-dashed border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-4 py-8 text-center font-bold">ما في نتائج</p>
            )}
            {visibleItems.length === 0 && !selectedSubject && (
                <div className="rounded-2xl border border-dashed border-[color:var(--saved-line)] bg-[var(--saved-soft)] px-4 py-8 text-center">
                    <p className="font-bold">محفوظاتك فارغة حاليًا</p>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--saved-muted)]">
                        افتح إحدى المواد واحفظ درسًا أو قسم الأسئلة أو الملخصات.
                    </p>
                    <a href={subjectsUrl} className="mt-4 inline-block rounded-xl bg-[#2459db] px-4 py-2 text-sm font-bold text-white hover:bg-blue-800">
                        تصفّح المواد
                    </a>
                </div>
            )}
        </section>
    );
}

function SavedHelp() {
    const [showForumMessage, setShowForumMessage] = useState(false);
    const forum = readObject("m-forum-v1");
    let forumCount = 0;
    if (Array.isArray(forum.saved)) {
        forumCount = forum.saved.length;
    }

    return (
        <aside aria-label="مساعدة المحفوظات" className="grid gap-4">
            <section className={cardClass + " p-4 sm:p-5"}>
                <h2 className="font-bold">كيف أحفظ محتوى؟</h2>
                <p className="my-3 text-sm leading-relaxed text-[color:var(--saved-muted)]">
                    من داخل «موادي» افتح صفحة المادة واضغط «حفظ المادة» أو أحد أزرار حفظ المصادر.
                </p>
                <a href={subjectsUrl} className={buttonClass}>اذهب إلى موادي</a>
            </section>

            <section className={cardClass + " p-4 sm:p-5"}>
                <h2 className="font-bold"><span aria-hidden="true">💬 </span>محفوظات المنتدى الدراسي</h2>
                <p className="my-3 text-sm leading-relaxed text-[color:var(--saved-muted)]">
                    لديك {forumCount} منشور أو تعليق محفوظ من منتدى الطلاب. افتحها للمتابعة والمراجعة.
                </p>
                <button type="button" className={buttonClass} onClick={() => setShowForumMessage(true)}>
                    عرض محفوظات المنتدى <span aria-hidden="true" dir="ltr">‹</span>
                </button>
                {showForumMessage && (
                    <p role="status" className="mt-3 rounded-xl bg-[var(--saved-soft)] px-4 py-2 text-sm">ما في نتائج</p>
                )}
            </section>

            <div className="rounded-2xl border border-[color:var(--saved-line)] bg-[var(--saved-accent-soft)] p-4 sm:p-5">
                <p className="font-bold">كل محفوظاتك على جهازك</p>
                <p className="mt-2 text-sm leading-relaxed text-[color:var(--saved-muted)]">
                    هذه النسخة تجريبية، ولا يوجد حساب سحابي أو مزامنة بين الأجهزة.
                </p>
            </div>
        </aside>
    );
}

function isSameBookmark(saved, item) {
    if (item.id != null) {
        return saved && saved.id === item.id;
    }

    // بعض العناصر القديمة ما إلها رقم، فنقارن بياناتها المحفوظة.
    return JSON.stringify(saved) === JSON.stringify(item);
}

function SavedItems({ initialBookmarks, attempts }) {
    const [bookmarks, setBookmarks] = useState(initialBookmarks);
    const [removeMessage, setRemoveMessage] = useState("");

    function removeBookmark(item) {
        const data = readObject(featureKey);
        if (!Array.isArray(data.bookmarks)) {
            setRemoveMessage("تعذّرت إزالة العنصر من المحفوظات.");
            return;
        }

        const remaining = [];
        let removed = false;
        for (const saved of data.bookmarks) {
            if (!removed && isSameBookmark(saved, item)) {
                removed = true;
            } else {
                remaining.push(saved);
            }
        }

        data.bookmarks = remaining;
        if (removed && !saveObject(featureKey, data)) {
            setRemoveMessage("تعذّرت إزالة العنصر من المحفوظات.");
            return;
        }

        setBookmarks(getBookmarks(data));
        setRemoveMessage("");
    }

    return (
        <>
            <header className="mb-[22px] flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                <div>
                    <p className="text-sm font-bold text-[color:var(--saved-accent)]">مصادري / المحفوظات</p>
                    <h1 className="mt-2 text-3xl font-bold">محفوظاتي</h1>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--saved-muted)]">
                        مراجعات ومواد وأسئلة تحفظها من داخل صفحة المادة أو البحث، وتجد المنشورات المحفوظة داخل منتدى الطلاب.
                    </p>
                </div>
                <span className="rounded-lg bg-[var(--saved-accent-soft)] px-3 py-1.5 text-sm font-bold text-[color:var(--saved-accent)]">
                    {bookmarks.length} محفوظ
                </span>
            </header>

            <ReviewOverview bookmarks={bookmarks} attempts={attempts} />
            <ReviewTools bookmarks={bookmarks} />

            {removeMessage && (
                <p role="status" className="mb-4 rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-panel)] p-3 text-sm">{removeMessage}</p>
            )}
            <div className="grid items-start gap-[18px] min-[950px]:grid-cols-[2fr_1fr]">
                <SavedLibrary bookmarks={bookmarks} onRemove={removeBookmark} />
                <SavedHelp />
            </div>
        </>
    );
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
    const [data] = useState(() => readObject(featureKey));
    const [dark, setDark] = useState(() => readText("m-theme", "light") === "dark");
    const [showRewards, setShowRewards] = useState(false);

    const bookmarks = getBookmarks(data);
    const attempts = Array.isArray(data.attempts) ? data.attempts : [];
    const rewards = readObject("m-rewards-v1");
    const profile = readObject("m-profile");
    const name = typeof profile.name === "string" ? profile.name.trim() : "";
    const initials = name ? getStudentInitials(name) : "طم";
    const country = readText("m-country", "فلسطين");
    const track = readText("m-track", "علمي");

    function toggleTheme() {
        const nextDark = !dark;
        setDark(nextDark);
        saveText("m-theme", nextDark ? "dark" : "light");
    }

    return (
        <main className="min-h-screen bg-[var(--saved-page)] pb-8 pt-24 text-[color:var(--saved-ink)] md:pt-44" style={{ ...(dark ? darkColors : lightColors), colorScheme: dark ? "dark" : "light" }}>
            <div className="mx-auto max-w-[1600px] px-4 sm:px-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm text-[color:var(--saved-muted)]">مَدارك / <strong className="text-[color:var(--saved-ink)]">المحفوظات</strong></p>
                    <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
                        <form action={searchUrl} className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-[color:var(--saved-line)] bg-[var(--saved-panel)] px-3 sm:w-auto">
                            <input name="q" type="search" aria-label="البحث داخل المنهاج" placeholder="ابحث عن مادة أو درس" className="min-w-0 flex-1 text-sm" />
                            <button type="submit" className="px-2 py-1 text-sm font-bold text-[color:var(--saved-accent)]">بحث</button>
                        </form>
                        <button type="button" aria-label="تبديل المظهر" aria-pressed={dark} onClick={toggleTheme} className={buttonClass}>
                            {dark ? "المظهر الفاتح" : "المظهر الداكن"}
                        </button>
                        <div className="relative">
                            <button type="button" aria-label="محفظة مكافآت مدارك" aria-controls="saved-rewards-message" aria-expanded={showRewards} onClick={() => setShowRewards(!showRewards)} className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">
                                🏆 {Number(rewards.cups) || 0} · 🪙 {Number(rewards.gold) || 0}
                            </button>
                            <p id="saved-rewards-message" role="status" hidden={!showRewards} className="absolute start-0 top-full z-10 mt-2 w-max rounded-lg border border-[color:var(--saved-line)] bg-[var(--saved-panel)] px-3 py-2 text-sm shadow-sm">ما في نتائج</p>
                        </div>
                        <a href={baseUrl + "react/notifications"} className={buttonClass}>الإشعارات</a>
                        <a href={baseUrl + "personal-profile.html"} className="flex items-center gap-2">
                            <span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-blue-200 font-bold text-blue-950">{initials}</span>
                            <span className="flex flex-col text-sm">
                                <strong>{name || "طالب مَدارك"}</strong>
                                <span className="text-xs text-[color:var(--saved-muted)]">{country} • {track}</span>
                            </span>
                        </a>
                    </div>
                </div>
                <SavedItems initialBookmarks={bookmarks} attempts={attempts} />
            </div>
        </main>
    );
}
