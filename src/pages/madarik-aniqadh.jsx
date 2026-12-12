import { useState } from "react";
import { usePageMock } from "../hooks/usePageMock.js";
import { showNoResults } from "../../show-no-results.js";

const rescueMockDefaults = {
    subjects: ["رياضيات", "فيزياء", "كيمياء", "اللغة العربية", "التاريخ", "الجغرافيا"],
    issues: ["تراكم الدروس", "بفهم الشرح لكن ما بعرف أحل", "مش فاهم أساسيات المادة"],
    minuteOptions: [15, 30, 45, 60, 90],
    defaultMinutes: 30,
};
const stages = ["بيانات البداية", "التشخيص", "النتيجة", "العلاج", "التحقق"];
const card = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";
const blueButton = "bg-[#2459db] text-white hover:bg-[#1d46ad]";
const lightButton = "bg-[#eaf1ff] text-[#1d46ad] hover:bg-blue-100";

function readSavedRescue() {
    try {
        return JSON.parse(localStorage.getItem("m-rescue-v1")) || {};
    } catch {
        return {};
    }
}

function getPreviousSubject(session) {
    try {
        return session.subject || localStorage.getItem("m-selected-subject");
    } catch {
        return session.subject;
    }
}

function RescueHero() {
    return (
        <section className="flex items-center justify-between gap-5 rounded-[22px] bg-linear-to-bl from-[#0c315e] via-[#235da8] to-[#178e9c] p-5 text-white sm:min-h-52 sm:p-8">
            <div>
                <p className="text-sm font-bold text-teal-100">RESCUE • تعلم من الأساس</p>
                <h2 className="mt-2 text-xl font-extrabold leading-relaxed sm:text-2xl">مش لازم تعيد المنهاج كله حتى تفهم درس واحد.</h2>
                <p className="mt-2 text-sm leading-relaxed text-blue-50">تشخيص قصير، ترتيب فجوات التأسيس، وخطوات مراجعة صغيرة قابلة للتنفيذ.</p>
                <div className="mt-4 flex flex-wrap items-start gap-3">
                    <a href={import.meta.env.BASE_URL + "my-study-plan.html"} className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#142847] hover:bg-blue-50">
                        <span aria-hidden="true">🚨 </span>الامتحان قرب وأنا متراكم
                    </a>
                    <p className="py-2 text-sm text-blue-50">ابدأ من اختبار المهارات أدناه</p>
                </div>
            </div>
            <span aria-hidden="true" className="hidden shrink-0 text-7xl drop-shadow-lg sm:block lg:mx-6">🛟</span>
        </section>
    );
}

function RescueStages() {
    return (
        <ol aria-label="مراحل مَدارك إنقاذ" className="my-4 grid grid-cols-5 gap-1.5 sm:gap-2">
            {stages.map((stage, index) => (
                <li key={stage} aria-current={index === 0 ? "step" : undefined} className="rounded-xl border border-slate-200 bg-white p-2 text-center text-xs aria-[current=step]:border-blue-300 aria-[current=step]:bg-blue-50 sm:text-sm">
                    <span className="mx-auto mb-1 grid size-6 place-items-center rounded-full bg-blue-100 font-bold text-blue-900">{index + 1}</span>
                    {stage}
                </li>
            ))}
        </ol>
    );
}

function Choices({ label, options, selected, onSelect, suffix = "" }) {
    return (
        <fieldset>
            <legend className="mb-2 text-sm font-bold">{label}</legend>
            <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                    <button key={option} type="button" aria-pressed={selected === option}
                        onClick={() => onSelect(option)}
                        className="min-h-11 cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-blue-50 aria-pressed:border-blue-400 aria-pressed:bg-blue-50">
                        {option}{suffix}
                    </button>
                ))}
            </div>
        </fieldset>
    );
}

function RescueSetup({ options, session }) {
    const { subjects, issues, minuteOptions, defaultMinutes } = options;
    const previousSubject = getPreviousSubject(session);
    const [subject, setSubject] = useState(subjects.includes(previousSubject) ? previousSubject : subjects[0]);
    const [issue, setIssue] = useState(issues.includes(session.issue) ? session.issue : issues[0]);
    const [minutes, setMinutes] = useState(minuteOptions.includes(session.minutes) ? session.minutes : defaultMinutes);

    return (
        <section className={card} aria-labelledby="rescue-setup-title">
            <h2 id="rescue-setup-title" className="mb-4 text-lg font-extrabold">أولًا: اختر نقطة البداية</h2>
            <div className="space-y-4">
                <div>
                    <label htmlFor="rescue-subject" className="mb-2 block text-sm font-bold">المادة التي تريد إنقاذها</label>
                    <select id="rescue-subject" value={subject} onChange={(event) => setSubject(event.target.value)} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm">
                        {subjects.map((name) => <option key={name}>{name}</option>)}
                    </select>
                </div>
                <Choices label="شو المشكلة الأكبر عندك؟" options={issues} selected={issue} onSelect={setIssue} />
                <Choices label="كم دقيقة تقدر تخصص للمراجعة؟" options={minuteOptions} selected={minutes} onSelect={setMinutes} suffix=" دقيقة" />
                <button type="button" className={"min-h-11 cursor-pointer rounded-xl px-4 text-sm font-bold " + blueButton} onClick={showNoResults}>ابدأ التشخيص</button>
            </div>
        </section>
    );
}

function RescueHistory({ history }) {
    if (!Array.isArray(history)) return null;
    const entries = history.filter((entry) => entry && typeof entry.subject === "string" && entry.subject.trim()).slice(0, 4);
    if (!entries.length) return null;

    return (
        <section className={card} aria-labelledby="rescue-history-title">
            <h2 id="rescue-history-title" className="font-extrabold">التشخيصات السابقة</h2>
            <ul className="mt-2 divide-y divide-slate-200">
                {entries.map((entry, index) => {
                    const date = new Date(entry.date);
                    const hasScore = Number.isFinite(entry.score) && Number.isFinite(entry.total);
                    const skills = Array.isArray(entry.weak) ? entry.weak.filter((skill) => typeof skill === "string" && skill.trim()) : [];
                    return (
                        <li key={index} className="py-3">
                            <strong>{entry.subject} {hasScore && <bdi>· {entry.score}/{entry.total}</bdi>}</strong>
                            {entry.date && !Number.isNaN(date.getTime()) && <p className="text-sm text-slate-600">{date.toLocaleDateString("ar-PS")}</p>}
                            {skills.length > 0 && <p className="text-sm text-slate-600">تحتاج مراجعة: {skills.join("، ")}</p>}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function RescueFollowUp() {
    return (
        <section aria-labelledby="rescue-follow-up-title" className={card}>
            <h2 id="rescue-follow-up-title" className="font-extrabold">متابعة المراجعة</h2>
            <div className="mt-3 flex flex-wrap gap-2">
                <a href={import.meta.env.BASE_URL + "my-study-plan.html"} className={"inline-flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-bold " + blueButton}>افتح خطتي الدراسية</a>
                <a href={import.meta.env.BASE_URL + "react/level-analysis"} className={"inline-flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-bold " + lightButton}>تحليل المستوى</a>
            </div>
        </section>
    );
}

export default function RescuePage() {
    const data = usePageMock("madarik-aniqadh", rescueMockDefaults);
    const [saved] = useState(readSavedRescue);
    if (!data) return <p role="status" className="madarik-page">جاري تحميل مَدارك إنقاذ…</p>;

    const hasOptions = Array.isArray(data.subjects) && data.subjects.length &&
        Array.isArray(data.issues) && data.issues.length &&
        Array.isArray(data.minuteOptions) && data.minuteOptions.includes(data.defaultMinutes);
    const options = hasOptions ? data : rescueMockDefaults;

    return (
        <main dir="rtl" className="madarik-page">
            <h1 className="mb-4">مَدارك إنقاذ</h1>
            <RescueHero />
            <RescueStages />
            <div className="grid items-start gap-4 lg:grid-cols-[1.65fr_1fr]">
                <RescueSetup options={options} session={saved.session || {}} />
                <div className="grid gap-4">
                    <RescueHistory history={saved.history} />
                    <RescueFollowUp />
                </div>
            </div>
        </main>
    );
}
