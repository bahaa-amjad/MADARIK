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

function readBookmarks() {
    try {
        const data = JSON.parse(localStorage.getItem("m-features-v1") || "{}");
        if (Array.isArray(data?.bookmarks)) {
            return data.bookmarks.filter((item) => item && typeof item.title === "string");
        }
    } catch {
        return [];
    }

    return [];
}

function SavedItem({ item }) {
    const [showMessage, setShowMessage] = useState(false);
    const date = new Date(item.added);
    const savedDate = item.added && !Number.isNaN(date.getTime())
        ? date.toLocaleDateString("ar-PS")
        : "";
    const details = [item.subject, kindLabels[item.kind] || "مصدر", savedDate]
        .filter(Boolean)
        .join(" · ");
    const openClass = "w-fit rounded-xl bg-[#eaf1ff] px-4 py-2 text-sm font-bold text-[#2459db] hover:bg-blue-100";

    return (
        <li className="border-b border-[#e8edf6] py-4 last:border-b-0">
            <div className="flex flex-wrap items-center gap-3">
                <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#eaf1ff] text-lg text-[#2459db]">▤</span>
                <div className="min-w-0 flex-1 basis-36">
                    <h3 className="break-words font-bold">{item.title}</h3>
                    <p className="mt-1 break-words text-sm text-slate-600">{details}</p>
                </div>
                {item.kind === "subject" ? (
                    <a className={openClass} href={subjectsUrl}>فتح</a>
                ) : (
                    <button className={openClass} type="button" onClick={() => setShowMessage(true)}>فتح</button>
                )}
            </div>
            {showMessage && (
                <p role="status" className="mt-3 rounded-xl bg-[#f4f7fd] px-4 py-2 text-sm text-slate-700">ما في نتائج</p>
            )}
        </li>
    );
}

function SavedItems({ bookmarks }) {
    return (
        <>
            <header className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                    <p className="text-sm font-bold text-[#2459db]">مصادري / المحفوظات</p>
                    <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">محفوظاتي</h1>
                    <p className="mt-2 leading-relaxed text-slate-600">
                        مراجعات ومواد وأسئلة تحفظها من داخل صفحة المادة أو البحث.
                    </p>
                </div>
                <span className="rounded-full bg-[#eaf1ff] px-4 py-2 text-sm font-bold text-[#2459db]">
                    {bookmarks.length.toLocaleString("ar-PS")} محفوظ
                </span>
            </header>

            <section aria-labelledby="saved-list-title" className="rounded-2xl border border-[#e8edf6] bg-white p-4 shadow-sm sm:p-6">
                <h2 id="saved-list-title" className="mb-4 text-lg font-bold">المحتوى المحفوظ</h2>
                {bookmarks.length ? (
                    <ul>
                        {bookmarks.map((item, index) => <SavedItem key={item.id ?? index} item={item} />)}
                    </ul>
                ) : (
                    <div className="rounded-2xl border border-dashed border-[#b9cae6] bg-[#f7f9fd] px-4 py-8 text-center">
                        <p className="font-bold">محفوظاتك فارغة حاليًا</p>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                            افتح إحدى المواد واحفظ درسًا أو قسم الأسئلة أو الملخصات.
                        </p>
                        <a href={subjectsUrl} className="mt-4 inline-block rounded-xl bg-[#2459db] px-4 py-2 text-sm font-bold text-white hover:bg-blue-800">
                            تصفّح المواد
                        </a>
                    </div>
                )}
            </section>
        </>
    );
}

const container = document.getElementById("saved-items-root");
createRoot(container).render(<SavedItems bookmarks={readBookmarks()} />);
