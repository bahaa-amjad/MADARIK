const card = "rounded-2xl border border-profile-border bg-profile-panel p-5 sm:p-6";
const badge = "w-fit rounded-full bg-profile-soft px-3 py-1 text-xs font-bold text-profile-muted";

export function ProfileDemoStats() {
    return (
        <section aria-label="مثال على ملخّص الإنجاز" className="mb-4">
            <p className="mb-2 text-sm font-bold text-profile-muted">أرقام توضيحية من النموذج</p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <DemoStat icon="◔" value="63%" label="التقدم العام" />
                <DemoStat icon="⭐" value="850" label="نقطة إنجاز" />
                <DemoStat icon="🏅" value="4" label="شارات مكتسبة" />
                <DemoStat icon="🔥" value="7" label="أيام متواصلة" />
            </div>
        </section>
    );
}

function DemoStat({ icon, value, label }) {
    return (
        <div className="flex items-center gap-3 rounded-2xl border border-profile-border bg-profile-panel p-3 sm:p-4">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-profile-soft text-profile-accent">{icon}</span>
            <div>
                <p className="text-lg font-extrabold">{value}</p>
                <p className="text-xs leading-relaxed text-profile-muted">{label}</p>
            </div>
        </div>
    );
}

function SubjectProgress({ subjects, subjectsUrl }) {
    const rows = [];
    for (const subject of subjects) {
        rows.push(
            <li key={subject.name}>
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                    <span>{subject.name}</span>
                    <strong>{subject.percent}%</strong>
                </div>
                <progress aria-label={subject.name} className="block h-2.5 w-full overflow-hidden rounded-full bg-profile-soft [&::-webkit-progress-bar]:bg-profile-soft [&::-webkit-progress-value]:bg-blue-600 [&::-moz-progress-bar]:bg-blue-600" max="100" value={subject.percent} />
            </li>
        );
    }

    return (
        <section aria-labelledby="profile-progress-title" className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-progress-title" className="font-extrabold">تقدمي في موادي</h2>
                <a href={subjectsUrl} className="inline-flex min-h-11 items-center text-sm font-bold text-profile-accent hover:underline">جميع المواد <span aria-hidden="true">←</span></a>
            </div>
            <ul className="mt-2 grid gap-3">{rows}</ul>
            <p className="mt-4 rounded-xl bg-profile-soft p-3 text-sm leading-relaxed text-profile-muted">النسب مبنية على الدروس المحفوظة في النموذج التجريبي على هذا الجهاز.</p>
        </section>
    );
}

function ProfileAchievements() {
    return (
        <section aria-labelledby="profile-badges-title" className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-badges-title" className="font-extrabold">شاراتي وإنجازاتي</h2>
                <span className={badge}>أمثلة</span>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                <li className={badge}>🔥 7 أيام متتالية</li>
                <li className={badge}>📚 قارئ مجتهد</li>
                <li className={badge}>🎯 بداية قوية</li>
                <li className={badge}>⭐ طالب نشيط</li>
            </ul>
            <div className="mt-4 border-t border-profile-border pt-4">
                <h3 className="font-bold">نشاطي الأخير</h3>
                <ul className="mt-3 grid gap-3 text-sm">
                    <li><strong>أنهيت تدريبًا قصيرًا</strong><p className="text-profile-muted">مثال توضيحي • رياضيات</p></li>
                    <li><strong>راجعت إحدى الوحدات</strong><p className="text-profile-muted">مثال توضيحي • التفاضل</p></li>
                    <li><strong>حصلت على شارة النشاط</strong><p className="text-profile-muted">بيانات تجريبية للواجهة</p></li>
                </ul>
            </div>
        </section>
    );
}

function AcademicAccount({ country, track, goal, changeTrack }) {
    let term = "التوجيهي";
    if (country === "مصر") {
        term = "الثانوية العامة";
    }

    return (
        <section aria-labelledby="profile-account-title" className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-account-title" className="font-extrabold">حسابي الدراسي</h2>
                <span className={badge}>{term}</span>
            </div>
            <div className="my-3 rounded-xl bg-profile-soft p-3 text-sm">
                <p className="font-bold">{country} • المسار {track}</p>
                <p className="mt-1 text-profile-muted">العام الدراسي 2026 / 2027 (تجريبي)</p>
            </div>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2 text-sm">
                <div>
                    <p className="font-bold">هدفي هذا العام</p>
                    <p className="mt-1 text-profile-muted">الوصول إلى معدل {goal}%</p>
                </div>
                <span className={badge}>🎯 هدف شخصي</span>
            </div>
            {changeTrack}
        </section>
    );
}

export default function ProfileProgress({ subjects, subjectsUrl, country, track, goal, changeTrack }) {
    return (
        <aside aria-label="التقدم والحساب الدراسي" className="grid gap-4">
            <SubjectProgress subjects={subjects} subjectsUrl={subjectsUrl} />
            <ProfileAchievements />
            <AcademicAccount country={country} track={track} goal={goal} changeTrack={changeTrack} />
        </aside>
    );
}
