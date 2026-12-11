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
const nextSteps = [
    "اختبار مهارات أساسية",
    "تحديد أول فجوة في سلسلة التعلم",
    "شرح صغير وسؤال تحقق لكل مهارة",
    "نقل خطة الطوارئ إلى «خطتي الدراسية»",
];

const card = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";
const blueButton = "bg-[#2459db] text-white hover:bg-[#1d46ad]";
const lightButton = "bg-[#eaf1ff] text-[#1d46ad] hover:bg-blue-100";

function readStartingData({ subjects, issues, minuteOptions, defaultMinutes }) {
    const defaults = { subject: subjects[0], issue: issues[0], minutes: defaultMinutes, history: [] };

    // نقرأ الاختيارات والتشخيصات المحفوظة على الجهاز.
    try {
        const saved = JSON.parse(localStorage.getItem("m-rescue-v1") || "{}") || {};
        const session = saved.session || {};
        const subject = session.subject || localStorage.getItem("m-selected-subject");

        if (subjects.includes(subject)) {
            defaults.subject = subject;
        }
        if (issues.includes(session.issue)) {
            defaults.issue = session.issue;
        }
        if (minuteOptions.includes(session.minutes)) {
            defaults.minutes = session.minutes;
        }
        if (Array.isArray(saved.history)) {
            for (const entry of saved.history) {
                if (defaults.history.length < 4 && entry && typeof entry.subject === "string" && entry.subject.trim()) {
                    defaults.history.push(entry);
                }
            }
        }
    } catch {
        // عند تعذر القراءة نعرض الاختيارات الافتراضية.
    }
    return defaults;
}

function MissingStepButton({ children, className }) {
    return (
        <button type="button" className={"min-h-11 cursor-pointer rounded-xl px-4 py-2 text-sm font-bold " + className} onClick={showNoResults}>
            {children}
        </button>
    );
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
    const stageItems = [];
    for (let index = 0; index < stages.length; index++) {
        const stage = stages[index];
        let currentStep;
        if (index === 0) {
            currentStep = "step";
        }

        stageItems.push(
            <li key={stage} aria-current={currentStep} className="flex flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-1 py-2 text-center text-xs text-slate-600 aria-[current=step]:border-blue-300 aria-[current=step]:bg-blue-50 aria-[current=step]:font-bold aria-[current=step]:text-blue-800 sm:flex-row sm:gap-2 sm:text-sm">
                <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-900">{index + 1}</span>
                {stage}
            </li>
        );
    }

    return <ol aria-label="مراحل مَدارك إنقاذ" className="my-4 grid grid-cols-5 gap-1.5 sm:gap-2">{stageItems}</ol>;
}

function ChoiceGroup({ label, options, value, onChange, suffix = "" }) {
    const buttons = [];
    for (const option of options) {
        buttons.push(
            <button
                key={option}
                type="button"
                aria-pressed={value === option}
                onClick={() => onChange(option)}
                className="min-h-11 cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-blue-50 aria-pressed:border-blue-400 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"
            >
                {option}{suffix}
            </button>
        );
    }

    return (
        <fieldset>
            <legend className="mb-2 text-sm font-bold">{label}</legend>
            <div className="flex flex-wrap gap-2">
                {buttons}
            </div>
        </fieldset>
    );
}

function RescueSetup({ initialChoices, options }) {
    const { subjects, issues, minuteOptions } = options;
    const [subject, setSubject] = useState(initialChoices.subject);
    const [issue, setIssue] = useState(initialChoices.issue);
    const [minutes, setMinutes] = useState(initialChoices.minutes);
    const subjectOptions = [];
    for (const name of subjects) {
        subjectOptions.push(<option key={name} value={name}>{name}</option>);
    }

    return (
        <section aria-labelledby="rescue-setup-title" className={card}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h2 id="rescue-setup-title" className="text-lg font-extrabold">أولًا: اختر نقطة البداية</h2>
                <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800">8 أسئلة تشخيصية</span>
            </div>

            <div className="space-y-5">
                <div>
                    <label htmlFor="rescue-subject" className="mb-2 block text-sm font-bold">المادة التي تريد إنقاذها</label>
                    <select id="rescue-subject" value={subject} onChange={(event) => setSubject(event.target.value)} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
                        {subjectOptions}
                    </select>
                </div>

                <ChoiceGroup label="شو المشكلة الأكبر عندك؟" options={issues} value={issue} onChange={setIssue} />
                <ChoiceGroup label="كم دقيقة تقدر تخصص للمراجعة اليوم؟" options={minuteOptions} value={minutes} onChange={setMinutes} suffix=" دقيقة" />

                <MissingStepButton className={blueButton}>ابدأ التشخيص <span aria-hidden="true" dir="ltr">‹</span></MissingStepButton>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
                الاختبار يعرض سؤالين لكل مهارة. النتيجة مؤشر أولي لتوجيه المراجعة وليست تقييمًا مدرسيًا معتمدًا.
            </p>
        </section>
    );
}

function RescueGuide() {
    const stepItems = [];
    for (let index = 0; index < nextSteps.length; index++) {
        const step = nextSteps[index];
        stepItems.push(
            <li key={step} className="flex items-center gap-3 text-sm font-medium">
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-xs font-bold text-blue-800">0{index + 1}</span>
                {step}
            </li>
        );
    }

    return (
        <aside aria-label="شرح مسار الإنقاذ" className="grid gap-4">
            <section className={card}>
                <h2 className="font-extrabold">ماذا سيحدث بعد التشخيص؟</h2>
                <ol className="mt-4 space-y-3">
                    {stepItems}
                </ol>
            </section>
            <section className="rounded-2xl border border-teal-200 bg-teal-50 p-5">
                <h2 className="font-extrabold text-teal-900"><span aria-hidden="true">🛟 </span>عندك امتحان قريب؟</h2>
                <p className="my-3 text-sm leading-relaxed text-teal-900">استخدم وضع الطوارئ لترتيب أولوياتك حسب الوقت المتاح، دون خطط مستحيلة.</p>
                <MissingStepButton className={lightButton}>افتح وضع الطوارئ <span aria-hidden="true" dir="ltr">‹</span></MissingStepButton>
            </section>
        </aside>
    );
}

function HistoryEntry({ entry }) {
    const date = new Date(entry.date);
    const hasDate = entry.date && !Number.isNaN(date.getTime());
    const hasScore = Number.isFinite(entry.score) && Number.isFinite(entry.total);
    const weakSkills = [];
    if (Array.isArray(entry.weak)) {
        for (const skill of entry.weak) {
            if (typeof skill === "string" && skill.trim()) {
                weakSkills.push(skill);
            }
        }
    }
    let advice = "توصية بتثبيت المهارات";
    if (weakSkills.length > 0) {
        advice = "تحتاج مراجعة: " + weakSkills.join("، ");
    }

    return (
        <li className="flex items-start gap-3 py-3">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50">🛟</span>
            <div className="min-w-0 wrap-break-word">
                <p className="font-bold">
                    {entry.subject}{hasScore && <> · <bdi>{entry.score}/{entry.total}</bdi></>}
                </p>
                {hasDate && (
                    <time className="mt-1 block text-sm text-slate-600" dateTime={date.toISOString()}>{date.toLocaleDateString("ar-PS")}</time>
                )}
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {advice}
                </p>
            </div>
        </li>
    );
}

function RescueHistory({ history }) {
    if (history.length === 0) {
        return null;
    }

    const entries = [];
    for (let index = 0; index < history.length; index++) {
        entries.push(<HistoryEntry key={index} entry={history[index]} />);
    }

    return (
        <section aria-labelledby="rescue-history-title" className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="rescue-history-title" className="font-extrabold">التشخيصات السابقة</h2>
                <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700">محفوظة على هذا الجهاز</span>
            </div>
            <ul className="mt-2 divide-y divide-slate-200">
                {entries}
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

function RescueContent({ options }) {
    const [startingData] = useState(() => readStartingData(options));

    return (
        <main dir="rtl" className="madarik-page">
            <header className="mb-5">
                <p className="text-sm font-bold text-[#2459DB]">ابدأ من الأساس</p>
                <h1 className="mt-1">مَدارك إنقاذ</h1>
                <p className="mt-2 text-sm leading-relaxed text-[#52647A]">اختبر المهارات، حدّد الفجوات، ثم اتبع خطوات مراجعة مناسبة.</p>
            </header>
            <RescueHero />
            <RescueStages />
            <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
                <RescueSetup initialChoices={startingData} options={options} />
                <RescueGuide />
            </div>
            <div className="mt-4 grid gap-4">
                <RescueHistory history={startingData.history} />
                <RescueFollowUp />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-slate-600">
                مَدارك إنقاذ في هذه النسخة نموذج تعليمي تفاعلي بأسئلة عامة، وليس تشخيصًا معتمدًا رسميًا أو نظام ذكاء اصطناعي متصلًا.
            </p>
        </main>
    );
}

export default function RescuePage() {
    const options = usePageMock("madarik-aniqadh", rescueMockDefaults);
    if (!options) {
        return <p role="status" className="px-4 pt-24 md:pt-44">جاري تحميل مَدارك إنقاذ…</p>;
    }

    return <RescueContent options={options} />;
}
