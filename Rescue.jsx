import { useState } from "react";
import { createRoot } from "react-dom/client";

const subjects = ["رياضيات", "فيزياء", "كيمياء", "اللغة العربية", "التاريخ", "الجغرافيا"];
const issues = ["تراكم الدروس", "بفهم الشرح لكن ما بعرف أحل", "مش فاهم أساسيات المادة"];
const minuteOptions = [15, 30, 45, 60, 90];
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

function readStartingChoices() {
    const defaults = { subject: subjects[0], issue: issues[0], minutes: 30 };

    // نقرأ اختيارات المستخدم المخزّنة من النموذج إن وُجدت.
    try {
        const saved = JSON.parse(localStorage.getItem("m-rescue-v1") || "{}");
        const session = saved?.session;
        const subject = session?.subject || localStorage.getItem("m-selected-subject");
        return {
            subject: subjects.includes(subject) ? subject : defaults.subject,
            issue: issues.includes(session?.issue) ? session.issue : defaults.issue,
            minutes: minuteOptions.includes(session?.minutes) ? session.minutes : defaults.minutes,
        };
    } catch {
        return defaults;
    }
}

function MissingStepButton({ children, className }) {
    const [showMessage, setShowMessage] = useState(false);

    return (
        <div>
            <button type="button" className={"min-h-11 cursor-pointer rounded-xl px-4 py-2 text-sm font-bold " + className} onClick={() => setShowMessage(true)}>
                {children}
            </button>
            <div role="status">
                {showMessage && (
                    <p className="mt-2 w-fit rounded-lg bg-white px-3 py-2 text-sm font-bold text-[#142847]">ما في نتائج</p>
                )}
            </div>
        </div>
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
                    <MissingStepButton className="bg-white text-[#142847] hover:bg-blue-50">
                        <span aria-hidden="true">🚨 </span>الامتحان قرب وأنا متراكم
                    </MissingStepButton>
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
                <li key={stage} aria-current={index === 0 ? "step" : undefined} className="flex flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-1 py-2 text-center text-xs text-slate-600 aria-[current=step]:border-blue-300 aria-[current=step]:bg-blue-50 aria-[current=step]:font-bold aria-[current=step]:text-blue-800 sm:flex-row sm:gap-2 sm:text-sm">
                    <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-blue-100 text-xs font-bold text-blue-900">{index + 1}</span>
                    {stage}
                </li>
            ))}
        </ol>
    );
}

function ChoiceGroup({ label, options, value, onChange, suffix = "" }) {
    return (
        <fieldset>
            <legend className="mb-2 text-sm font-bold">{label}</legend>
            <div className="flex flex-wrap gap-2">
                {options.map((option) => (
                    <button
                        key={option}
                        type="button"
                        aria-pressed={value === option}
                        onClick={() => onChange(option)}
                        className="min-h-11 cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-blue-50 aria-pressed:border-blue-400 aria-pressed:bg-blue-50 aria-pressed:text-blue-800"
                    >
                        {option}{suffix}
                    </button>
                ))}
            </div>
        </fieldset>
    );
}

function RescueSetup({ subject, onSubjectChange, initialChoices }) {
    const [issue, setIssue] = useState(initialChoices.issue);
    const [minutes, setMinutes] = useState(initialChoices.minutes);

    return (
        <section aria-labelledby="rescue-setup-title" className={card}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h2 id="rescue-setup-title" className="text-lg font-extrabold">أولًا: اختر نقطة البداية</h2>
                <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-800">8 أسئلة تشخيصية</span>
            </div>

            <div className="space-y-5">
                <div>
                    <label htmlFor="rescue-subject" className="mb-2 block text-sm font-bold">المادة التي تريد إنقاذها</label>
                    <select id="rescue-subject" value={subject} onChange={(event) => onSubjectChange(event.target.value)} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
                        {subjects.map((name) => <option key={name} value={name}>{name}</option>)}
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
    return (
        <aside aria-label="شرح مسار الإنقاذ" className="grid gap-4">
            <section className={card}>
                <h2 className="font-extrabold">ماذا سيحدث بعد التشخيص؟</h2>
                <ol className="mt-4 space-y-3">
                    {nextSteps.map((step, index) => (
                        <li key={step} className="flex items-center gap-3 text-sm font-medium">
                            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-xs font-bold text-blue-800">0{index + 1}</span>
                            {step}
                        </li>
                    ))}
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

function RescuePage() {
    const [initialChoices] = useState(readStartingChoices);
    const [subject, setSubject] = useState(initialChoices.subject);

    return (
        <>
            <div className="mb-5">
                <p className="text-sm font-bold text-[#2459db]">مَدارك / أدوات التعلم</p>
                <h1 className="mt-2 text-3xl font-extrabold"><span aria-hidden="true">🛟 </span>مَدارك إنقاذ</h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    اعرف أين تعطل فهمك، وابدأ علاج الفجوات الأساسية في {subject} قبل التوسع في الدروس.
                </p>
            </div>
            <RescueHero />
            <RescueStages />
            <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
                <RescueSetup subject={subject} onSubjectChange={setSubject} initialChoices={initialChoices} />
                <RescueGuide />
            </div>
        </>
    );
}

createRoot(document.getElementById("rescue-root")).render(<RescuePage />);
