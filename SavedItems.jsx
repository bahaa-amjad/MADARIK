import { useState } from "react";
import { createRoot } from "react-dom/client";

const kindLabels = {
    subject: "مادة",
    unit: "وحدة",
    papers: "أسئلة السنوات",
    summaries: "ملخصات",
    question: "سؤال",
};

const subjectsUrl = "./subjects.html";
const searchUrl = "./curriculum-search.html";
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

const cardClass = "rounded-[20px] border border-line bg-panel";
const buttonClass = "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-accent-soft px-4 py-2 text-sm font-bold text-accent hover:underline";
const inputClass = "w-full rounded-xl border border-line bg-soft px-4 py-3 text-sm focus:border-accent focus:outline-none";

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
                <span className="text-xs leading-relaxed text-muted sm:text-sm">{label}</span>
            </div>
        );
    }

    return (
        <section aria-label="مكتبة المراجعة الشخصية" className="mb-[18px] grid gap-[18px] min-[950px]:grid-cols-[1.2fr_1fr]">
            <div className="flex items-start gap-4 rounded-[20px] border border-line bg-linear-to-bl from-accent-soft to-panel p-5 sm:p-[26px]">
                <span aria-hidden="true" className="grid size-[56px] shrink-0 place-items-center rounded-2xl border border-line bg-panel text-2xl">🔖</span>
                <div className="min-w-0">
                    <h2 className="text-lg font-bold">مكتبة المراجعة الشخصية</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">حوّل المحفوظات من قائمة روابط إلى جلسة مراجعة منظمة، مع تصدير قائمة مصادر قابلة للاستخدام.</p>
                    <p className="mt-3 text-xs font-bold text-accent sm:text-sm">المصادر تبدأ فارغة وتزداد حين تحفظ شيئًا.</p>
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
            textClass = "text-muted line-through";
        }

        options.push(
            <label key={step} className="flex min-h-[53px] cursor-pointer items-center gap-3 rounded-xl border border-line bg-soft px-4 py-3 text-sm">
                <input type="checkbox" checked={checked} onChange={() => onToggle(index)} className="size-4 accent-blue-600" />
                <span className={textClass}>{step}</span>
            </label>
        );
    }

    return <div className="grid gap-2.5">{options}</div>;
}

function ReviewTools({ bookmarks }) {
    const [notes, setNotes] = useState(() => {
        const saved = readObject("m-depth-work").saved || {};
        let checks = [];
        if (Array.isArray(saved.checks)) {
            checks = saved.checks;
        }
        return { checks, goal: saved.goal || "", note: saved.note || "" };
    });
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
                    <span className="rounded-lg bg-soft px-3 py-1.5 text-sm font-bold text-muted">{completed} / {steps.length} خطوة</span>
                </div>
                <p className="mb-4 mt-1 text-sm leading-relaxed text-muted">خطوات شخصية اختيارية تساعدك تتقن استخدام هذا القسم، ولا تمنح نقاطًا تلقائيًا.</p>

                <ReviewChecklist checks={notes.checks} onToggle={toggleStep} />

                <div className="mt-4 flex flex-wrap gap-2.5">
                    <a href={subjectsUrl} className={buttonClass}>فتح موادي <span aria-hidden="true" dir="ltr">‹</span></a>
                    <a href={searchUrl} className={buttonClass}>بحث عن درس <span aria-hidden="true" dir="ltr">‹</span></a>
                </div>

                <div className="mt-[18px] border-t border-line pt-4">
                    <h3 className="font-bold">قائمة المراجعة</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">يمكن تصدير أسماء العناصر المحفوظة كملف نصي، أو العودة لحفظ المزيد.</p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                        <button type="button" onClick={() => downloadBookmarks(bookmarks)} className={buttonClass}>
                            <span aria-hidden="true">📥</span> تصدير المحفوظات
                        </button>
                        <a href={subjectsUrl} className="inline-flex min-h-10 items-center rounded-xl border border-line bg-panel px-4 py-2 text-sm font-bold hover:underline">إضافة مصدر جديد</a>
                    </div>
                </div>
            </section>

            <section className={cardClass + " p-4 sm:p-[22px]"}>
                <h2 className="font-bold">هدفي في هذا القسم</h2>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>
                <label htmlFor="saved-goal" className="mb-1 block text-sm text-muted">هدفي لهذا الأسبوع</label>
                <input id="saved-goal" value={notes.goal} onChange={(event) => updateNotes("goal", event.target.value)} maxLength={130} placeholder="مثال: أراجع 3 عناصر" className={inputClass} />

                <label htmlFor="saved-note" className="mb-1 mt-4 block text-sm text-muted">ملاحظاتي</label>
                <textarea id="saved-note" value={notes.note} onChange={(event) => updateNotes("note", event.target.value)} maxLength={600} rows={4} placeholder="اكتب ملاحظة قصيرة..." className={inputClass} />
                <p className="mt-3 text-sm leading-relaxed text-muted">الملاحظات شخصية وتجريبية، لا تظهر للطلاب الآخرين.</p>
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
    const openClass = "w-fit rounded-xl bg-accent-soft px-4 py-2 text-sm font-bold text-accent hover:underline";
    let openAction = <button className={openClass} type="button" onClick={() => setShowMessage(true)}>فتح</button>;
    if (item.kind === "subject") {
        openAction = <a className={openClass} href={subjectsUrl}>فتح</a>;
    }

    return (
        <li className="border-b border-line py-4 last:border-b-0">
            <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-lg text-accent">▤</span>
                <div className="min-w-0 flex-1 basis-36">
                    <h3 className="break-words font-bold">{item.title}</h3>
                    <p className="mt-1 break-words text-sm text-muted">{details}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {openAction}
                    <button type="button" className="cursor-pointer rounded-xl border border-line px-4 py-2 text-sm font-bold hover:bg-soft" onClick={() => onRemove(item)}>
                        إزالة
                    </button>
                </div>
            </div>
            {showMessage && (
                <p role="status" className="mt-3 rounded-xl bg-soft px-4 py-2 text-sm text-ink">ما في نتائج</p>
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
                className="cursor-pointer rounded-xl border border-line bg-soft px-3 py-2 text-sm font-bold hover:text-accent aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent"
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
                <p role="status" className="rounded-2xl border border-dashed border-line bg-soft px-4 py-8 text-center font-bold">ما في نتائج</p>
            )}
            {visibleItems.length === 0 && !selectedSubject && (
                <div className="rounded-2xl border border-dashed border-line bg-soft px-4 py-8 text-center">
                    <p className="font-bold">محفوظاتك فارغة حاليًا</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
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
                <p className="my-3 text-sm leading-relaxed text-muted">
                    من داخل «موادي» افتح صفحة المادة واضغط «حفظ المادة» أو أحد أزرار حفظ المصادر.
                </p>
                <a href={subjectsUrl} className={buttonClass}>اذهب إلى موادي</a>
            </section>

            <section className={cardClass + " p-4 sm:p-5"}>
                <h2 className="font-bold"><span aria-hidden="true">💬 </span>محفوظات المنتدى الدراسي</h2>
                <p className="my-3 text-sm leading-relaxed text-muted">
                    لديك {forumCount} منشور أو تعليق محفوظ من منتدى الطلاب. افتحها للمتابعة والمراجعة.
                </p>
                <button type="button" className={buttonClass} onClick={() => setShowForumMessage(true)}>
                    عرض محفوظات المنتدى <span aria-hidden="true" dir="ltr">‹</span>
                </button>
                {showForumMessage && (
                    <p role="status" className="mt-3 rounded-xl bg-soft px-4 py-2 text-sm">ما في نتائج</p>
                )}
            </section>

            <div className="rounded-2xl border border-line bg-accent-soft p-4 sm:p-5">
                <p className="font-bold">كل محفوظاتك على جهازك</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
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
                    <p className="text-sm font-bold text-accent">مصادري / المحفوظات</p>
                    <h1 className="mt-2 text-3xl font-bold">محفوظاتي</h1>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                        مراجعات ومواد وأسئلة تحفظها من داخل صفحة المادة أو البحث، وتجد المنشورات المحفوظة داخل منتدى الطلاب.
                    </p>
                </div>
                <span className="rounded-lg bg-accent-soft px-3 py-1.5 text-sm font-bold text-accent">
                    {bookmarks.length} محفوظ
                </span>
            </header>

            <ReviewOverview bookmarks={bookmarks} attempts={attempts} />
            <ReviewTools bookmarks={bookmarks} />

            {removeMessage && (
                <p role="status" className="mb-4 rounded-xl border border-line bg-panel p-3 text-sm">{removeMessage}</p>
            )}
            <div className="grid items-start gap-[18px] min-[950px]:grid-cols-[2fr_1fr]">
                <SavedLibrary bookmarks={bookmarks} onRemove={removeBookmark} />
                <SavedHelp />
            </div>
        </>
    );
}

function setupTopBar() {
    const themeButton = document.getElementById("saved-theme");

    function showTheme(dark) {
        document.documentElement.classList.toggle("saved-dark", dark);
        themeButton.setAttribute("aria-pressed", String(dark));
    }

    showTheme(readText("m-theme", "light") === "dark");
    themeButton.addEventListener("click", () => {
        const dark = !document.documentElement.classList.contains("saved-dark");
        showTheme(dark);
        if (dark) {
            saveText("m-theme", "dark");
        } else {
            saveText("m-theme", "light");
        }
    });

    const rewards = readObject("m-rewards-v1");
    document.getElementById("saved-cups").textContent = Number(rewards.cups) || 0;
    document.getElementById("saved-gold").textContent = Number(rewards.gold) || 0;
    const rewardsButton = document.getElementById("saved-rewards");
    const message = document.getElementById("saved-rewards-message");
    rewardsButton.addEventListener("click", () => {
        message.hidden = false;
        message.textContent = "ما في نتائج";
        rewardsButton.setAttribute("aria-expanded", "true");
    });

    const profile = readObject("m-profile");
    if (typeof profile.name === "string" && profile.name.trim()) {
        const name = profile.name.trim();
        document.getElementById("saved-student").textContent = name;
        const words = name.split(/\s+/);
        let initials = words[0][0];
        if (words.length > 1) {
            initials += words[1][0];
        }
        document.getElementById("saved-avatar").textContent = initials;
    }
    const country = readText("m-country", "فلسطين");
    const track = readText("m-track", "علمي");
    document.getElementById("saved-track").textContent = country + " • " + track;
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

setupTopBar();
const data = readObject(featureKey);
const bookmarks = getBookmarks(data);
let attempts = [];
if (Array.isArray(data.attempts)) {
    attempts = data.attempts;
}
const container = document.getElementById("saved-items-root");
createRoot(container).render(<SavedItems initialBookmarks={bookmarks} attempts={attempts} />);
