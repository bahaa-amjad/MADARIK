import { useState } from "react";
import { usePageMock } from "../hooks/usePageMock.js";
import { showNoResults } from "../../show-no-results.js";
import { getStudentInitials } from "../../student-name.js";
import { Link } from "react-router";
import { useAuth } from "../auth/AuthProvider.jsx";

const profileMockDefaults = {
    defaults: {
        name: "طالب مَدارك",
        grade: "الثاني عشر",
        goal: 95,
        about: "أسعى لتنظيم دراستي والتقدم خطوة بخطوة.",
    },
    grades: ["العاشر", "الحادي عشر", "الثاني عشر"],
};

const muted = "text-sm text-[#52647a]";
const profileKey = "m-profile";
const workKey = "m-depth-work";
const subjectsUrl = import.meta.env.BASE_URL + "react/subjects";
const levelUrl = import.meta.env.BASE_URL + "react/level-analysis";
const card = "rounded-2xl border border-[#dbe3f0] bg-white p-5 sm:p-6";
const primary = "inline-flex min-h-11 items-center rounded-xl bg-[#2459db] px-4 py-2 text-sm font-bold text-white hover:bg-[#1d46ad]";
const secondary = "inline-flex min-h-11 items-center rounded-xl border border-[#dbe3f0] bg-white px-4 py-2 text-sm font-bold text-[#2459db] hover:bg-[#eef3fc]";

function readText(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch {
        return fallback;
    }
}

function readRecord(key) {
    try {
        const data = JSON.parse(readText(key, "{}"));
        return data && typeof data === "object" && !Array.isArray(data) ? data : {};
    } catch {
        return {};
    }
}

function saveRecord(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch {
        return false;
    }
}

function loadProfile(profile, defaults) {
    const name = typeof profile.name === "string" && profile.name.trim() ? profile.name : defaults.name;
    return {
        ...profile,
        name,
        grade: profile.grade || defaults.grade,
        goal: profile.goal ?? defaults.goal,
        about: profile.about ?? defaults.about,
    };
}

function loadActivity() {
    const { tasks, attempts, bookmarks, focusLogs } = readRecord("m-features-v1");
    let minutes = 0;
    if (Array.isArray(focusLogs)) {
        for (const log of focusLogs) minutes += Number(log?.minutes) || 0;
    }
    return [
        ["مهام منجزة", Array.isArray(tasks) ? tasks.filter((task) => task?.done).length : 0],
        ["إجابات", Array.isArray(attempts) ? attempts.length : 0],
        ["دقائق تركيز", minutes],
        ["محفوظات", Array.isArray(bookmarks) ? bookmarks.length : 0],
    ];
}

function ProfileCover({ profile, country, track }) {
    const photo = profile.photo;
    const validPhoto = typeof photo === "string" &&
        ["png", "jpeg", "jpg", "webp"].some((type) => photo.startsWith("data:image/" + type + ";base64,"));

    return (
        <section className="mb-4 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-linear-to-bl from-[#123764] via-[#245a91] to-[#227b92] p-5 text-white sm:p-8">
            <div className="flex min-w-0 items-center gap-4">
                {validPhoto ? (
                    <img src={photo} alt="الصورة الشخصية" className="size-20 shrink-0 rounded-2xl border border-white/50 object-cover" />
                ) : (
                    <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-2xl bg-white/20 text-3xl font-bold">
                        {getStudentInitials(profile.name)}
                    </span>
                )}
                <div className="min-w-0 wrap-break-word">
                    <h2 className="text-2xl font-extrabold sm:text-3xl">{profile.name}</h2>
                    <p className="mt-2 text-sm text-blue-50">{profile.grade} • {country} / {track}</p>
                    {profile.school && <p className="mt-1 text-sm text-blue-50">{profile.school}</p>}
                </div>
            </div>
            <button type="button" className={secondary + " cursor-pointer"} onClick={() => document.getElementById("profileName")?.focus()}>تعديل بياناتي</button>
        </section>
    );
}

const fieldClass = "mt-1 block min-h-11 w-full rounded-xl border border-[#dbe3f0] bg-[#eef3fc] px-3 py-2 text-sm focus:border-blue-500 focus:outline-none";

function ProfileField({ id, name, label, type = "text", value, maxLength, placeholder, required, direction }) {
    return (
        <label className="block text-sm font-bold" htmlFor={id}>
            {label}
            <input id={id} className={fieldClass} type={type} name={name} defaultValue={value} maxLength={maxLength} placeholder={placeholder} required={required} dir={direction} />
        </label>
    );
}

function ProfileForm({ profile, grades, onSave }) {
    const [message, setMessage] = useState("");

    function saveProfile(event) {
        event.preventDefault();
        const details = readRecord(profileKey);
        const fields = new FormData(event.currentTarget);
        for (const [name, value] of fields) details[name] = value.trim();
        details.grade = fields.get("grade");
        if (!details.name) {
            setMessage("يرجى إدخال اسم الطالب.");
            return;
        }
        details.goal = Number(details.goal);
        if (!saveRecord(profileKey, details)) {
            setMessage("تعذّر حفظ التعديلات على هذا المتصفح.");
            return;
        }
        onSave(details);
        setMessage("تم حفظ التعديلات على هذا المتصفح.");
    }

    return (
        <section className={card} aria-labelledby="profile-details-title">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-details-title" className="text-lg font-extrabold">بياناتي الشخصية</h2>
                <span className="rounded-full bg-[#eef3fc] px-3 py-1 text-xs font-bold text-[#2459db]">قابلة للتعديل</span>
            </div>
            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
                <ProfileField id="profileName" name="name" label="الاسم المعروض *" value={profile.name} maxLength={60} placeholder="اكتب اسمك" required />
                <ProfileField id="profileEmail" name="email" label="البريد الإلكتروني" type="email" value={profile.email} maxLength={100} placeholder="student@example.com" direction="ltr" />
                <ProfileField id="profilePhone" name="phone" label="رقم الهاتف (اختياري)" type="tel" value={profile.phone} maxLength={25} placeholder="+970 ..." direction="ltr" />
                <ProfileField id="profileCity" name="city" label="المدينة" value={profile.city} maxLength={55} placeholder="مثال: نابلس" />
                <ProfileField id="profileSchool" name="school" label="المدرسة" value={profile.school} maxLength={90} placeholder="اسم المدرسة" />
                <label className="block text-sm font-bold" htmlFor="profileGrade">الصف الدراسي
                    <select id="profileGrade" name="grade" className={fieldClass} defaultValue={profile.grade}>
                        {grades.map((grade) => <option key={grade}>{grade}</option>)}
                    </select>
                </label>
                <label className="block text-sm font-bold" htmlFor="profileGoal">الهدف الدراسي (%)
                    <input id="profileGoal" name="goal" className={fieldClass} type="number" min="1" max="100" step="any" defaultValue={profile.goal} required />
                </label>
                <label className="block text-sm font-bold sm:col-span-2" htmlFor="profileAbout">نبذة عني
                    <textarea id="profileAbout" name="about" className={fieldClass} rows={3} maxLength={350} defaultValue={profile.about} placeholder="حدثنا عن طموحاتك الدراسية..." />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                    <p className="text-sm text-[#52647a]">* الحقول المطلوبة. الحفظ محلي في المتصفح فقط.</p>
                    <button type="submit" className={primary + " cursor-pointer"}>حفظ التغييرات</button>
                </div>
                <p role="status" className="text-sm font-bold text-[#2459db] empty:hidden sm:col-span-2">{message}</p>
            </form>
        </section>
    );
}

function WeeklyGoal() {
    const work = readRecord(workKey).profile || {};
    const [failed, setFailed] = useState(false);

    function saveGoal(name, value) {
        const allWork = readRecord(workKey);
        allWork.profile = { ...allWork.profile, [name]: value };
        setFailed(!saveRecord(workKey, allWork));
    }

    return (
        <section className={card}>
            <h2 className="mb-3 text-lg font-bold">هدفي لهذا الأسبوع</h2>
            <label className="block text-sm" htmlFor="profile-weekly-goal">الهدف
                <input id="profile-weekly-goal" defaultValue={work.goal || ""} onChange={(event) => saveGoal("goal", event.target.value)} className={fieldClass} maxLength={130} />
            </label>
            <label className="mt-3 block text-sm" htmlFor="profile-private-note">ملاحظتي
                <textarea id="profile-private-note" defaultValue={work.note || ""} onChange={(event) => saveGoal("note", event.target.value)} className={fieldClass} rows={3} maxLength={600} />
            </label>
            {failed && <p role="status" className="mt-2 text-sm text-red-600">تعذّر الحفظ على هذا المتصفح.</p>}
        </section>
    );
}

export default function PersonalProfile() {
    const mockData = usePageMock("personal-profile", profileMockDefaults);
    const [savedProfile, setProfile] = useState(() => readRecord(profileKey));
    const { user, isAdmin, loading } = useAuth();
    const [activity] = useState(loadActivity);

    if (!mockData) return <p role="status" className="madarik-page">جاري تحميل الملف الشخصي…</p>;

    const grades = Array.isArray(mockData.grades) && mockData.grades.length ? mockData.grades : profileMockDefaults.grades;
    const defaults = { ...profileMockDefaults.defaults, ...mockData.defaults };
    const profile = loadProfile(savedProfile, defaults);
    const country = readText("m-country", "فلسطين");
    const track = readText("m-track", "علمي");

    return (
        <main dir="rtl" className="madarik-page min-h-screen bg-[#e8edf6] text-[#142847] [&_input]:scroll-mt-44" style={{ colorScheme: "light" }}>
            <div className="mx-auto max-w-7xl">
                <header className="mb-5">
                    <p className="text-sm font-bold text-[#2459db]">إعداداتك وإنجازك</p>
                    <h1 className="mt-1">الملف الشخصي</h1>
                </header>
                <ProfileCover profile={profile} country={country} track={track} />
                <section className={card + " mb-4"}>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-extrabold">نشاطك الدراسي</h2>
                        <a href={levelUrl} className={secondary}>تحليل المستوى</a>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {activity.map(([label, value]) => (
                            <div key={label} className="rounded-xl bg-[#eef3fc] p-3 text-center">
                                <strong className="block text-xl">{value}</strong>
                                <span className={muted}>{label}</span>
                            </div>
                        ))}
                    </div>
                </section>
                <div className="grid items-start gap-4 lg:grid-cols-[1.7fr_1fr]">
                    <ProfileForm profile={profile} grades={grades} onSave={setProfile} />
                    <div className="grid gap-4">
                        <WeeklyGoal />
                        <section className={card}>
                            <h2 className="text-lg font-bold">إعدادات الدراسة</h2>
                            <p className={muted + " mt-2"}>الهدف الدراسي: {profile.goal}%</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                <a href={subjectsUrl} className={secondary}>موادي</a>
                                <button type="button" className={secondary + " cursor-pointer"} onClick={showNoResults}>تغيير الدولة والمسار</button>
                            </div>
                        </section>
                    </div>
                </div>
                <div className="mt-4">
                    {!loading && (
                        <section className={card + " mb-4 flex flex-wrap items-center justify-between gap-3"} aria-labelledby="profile-account-title">
                            <div>
                                <h2 id="profile-account-title" className="text-lg font-extrabold">حساب مدارك</h2>
                                {user && <p className="mt-1 break-all text-sm" dir="ltr">{user.email}</p>}
                            </div>
                            {!user && <Link to="/login" className={primary}>تسجيل الدخول</Link>}
                            {isAdmin && <Link to="/react/admin-dashboard" className={primary}>فتح لوحة الإدارة</Link>}
                        </section>
                    )}
                </div>
            </div>
        </main>
    );
}
