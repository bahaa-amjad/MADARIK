import { useState } from "react";

const panel = "rounded-2xl border border-profile-border bg-profile-panel p-5";
const link = "inline-flex min-h-11 items-center rounded-xl bg-profile-soft px-3 py-2 text-sm font-bold text-profile-accent hover:bg-profile-soft";
const field = "mt-1 w-full rounded-xl border border-profile-border bg-profile-soft px-3 py-2.5 text-sm text-profile-ink focus:border-blue-500 focus:outline-none";
const steps = [
    "راجع معلومات الملف الشخصي",
    "حدد هدفًا أسبوعيًا للدراسة",
    "عدّل تفضيلات الواجهة",
];

function Overview({ activity, subjectCount }) {
    return (
        <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
            <section className="flex items-start gap-4 rounded-2xl border border-profile-border bg-linear-to-bl from-profile-soft to-profile-panel p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-profile-border bg-profile-panel text-xl" aria-hidden="true">👤</span>
                <div>
                    <h2 className="text-lg font-extrabold">ملفك وخطتك الشخصية</h2>
                    <p className="mt-2 text-sm leading-relaxed text-profile-muted">أكمل بيانات الملف وعدّل أهدافك الشخصية وتفضيلات الدراسة دون مشاركة تفاصيل شخصية مع طلاب آخرين.</p>
                    <p className="mt-2 text-sm font-bold text-profile-accent">احفظ اسمًا تجريبيًا ولا تضف معلومات حساسة.</p>
                </div>
            </section>
            <div className="grid grid-cols-3 gap-2">
                <ActivityNumber value={subjectCount} label="مادة دراسية" />
                <ActivityNumber value={activity.tasks} label="مهام أنجزتها" />
                <ActivityNumber value={activity.bookmarks} label="مصادر حفظتها" />
            </div>
        </div>
    );
}

function ActivityNumber({ value, label }) {
    return (
        <div className="grid min-h-24 content-center gap-1 rounded-2xl border border-profile-border bg-profile-panel p-2 text-center sm:p-3">
            <strong className="text-2xl">{value}</strong>
            <span className="text-xs leading-relaxed text-profile-muted sm:text-sm">{label}</span>
        </div>
    );
}

function ProfileChecklist({ checks, onCheck, subjectsUrl, levelUrl }) {
    const rows = [];
    let completed = 0;
    for (let index = 0; index < steps.length; index++) {
        const checked = Boolean(checks[index]);
        if (checked) {
            completed++;
        }
        rows.push(
            <label key={steps[index]} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-profile-border bg-profile-soft px-3 py-2 text-sm">
                <input type="checkbox" checked={checked} onChange={() => onCheck(index)} className="size-4 shrink-0 accent-blue-600" />
                <span>{steps[index]}</span>
            </label>
        );
    }

    return (
        <section className={panel}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-extrabold">خطوات استخدام الصفحة</h2>
                <span className="rounded-lg bg-profile-soft px-2 py-1 text-xs text-profile-muted">{completed} / {steps.length} خطوة</span>
            </div>
            <div className="mt-3 grid gap-2">{rows}</div>
            <div className="mt-3 flex flex-wrap gap-2">
                <a href={subjectsUrl} className={link}>موادي</a>
                <a href={levelUrl} className={link}>تحليل المستوى</a>
            </div>
            <div className="mt-4 border-t border-profile-border pt-3">
                <h3 className="text-sm font-bold">خصوصية الطالب</h3>
                <p className="mt-1 text-sm leading-relaxed text-profile-muted">البيانات محفوظة في هذا المتصفح، ولا يشاركها مَدارك مع الطلاب الآخرين.</p>
            </div>
        </section>
    );
}

function WeeklyGoal({ goal, note, onChange, failed }) {
    return (
        <section className={panel}>
            <h2 className="font-extrabold">هدفي في هذا القسم</h2>
            <p className="mb-3 mt-1 text-sm leading-relaxed text-profile-muted">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>
            <label className="block text-sm text-profile-muted" htmlFor="profile-weekly-goal">هدفي لهذا الأسبوع
                <input id="profile-weekly-goal" value={goal} onChange={(event) => onChange("goal", event.target.value)} className={field} maxLength={130} placeholder="مثال: أراجع 3 عناصر" />
            </label>
            <label className="mt-3 block text-sm text-profile-muted" htmlFor="profile-private-note">ملاحظاتي
                <textarea id="profile-private-note" value={note} onChange={(event) => onChange("note", event.target.value)} className={field} rows={3} maxLength={600} placeholder="اكتب ملاحظة قصيرة..." />
            </label>
            {failed && <p role="status" className="mt-2 text-sm font-bold text-red-700">تعذّر الحفظ على هذا المتصفح.</p>}
        </section>
    );
}

export default function ProfileTools({ activity, subjectCount, subjectsUrl, levelUrl, readWork, saveWork }) {
    function loadWork() {
        const saved = readWork();
        let checks = [];
        if (Array.isArray(saved.checks)) {
            checks = saved.checks;
        }
        return { checks, goal: saved.goal || "", note: saved.note || "" };
    }

    const [work, setWork] = useState(loadWork);
    const [failed, setFailed] = useState(false);

    function updateWork(name, value) {
        const updated = { checks: work.checks, goal: work.goal, note: work.note };
        updated[name] = value;
        setWork(updated);
        setFailed(!saveWork(updated));
    }

    function toggleStep(index) {
        const checks = [];
        for (const checked of work.checks) {
            checks.push(checked);
        }
        checks[index] = !checks[index];
        updateWork("checks", checks);
    }

    return (
        <div className="mb-4 grid gap-3">
            <Overview activity={activity} subjectCount={subjectCount} />
            <div className="grid gap-3 lg:grid-cols-[1.25fr_1fr]">
                <ProfileChecklist checks={work.checks} onCheck={toggleStep} subjectsUrl={subjectsUrl} levelUrl={levelUrl} />
                <WeeklyGoal goal={work.goal} note={work.note} onChange={updateWork} failed={failed} />
            </div>
        </div>
    );
}
