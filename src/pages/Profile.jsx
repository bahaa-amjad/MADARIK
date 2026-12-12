import { useState } from "react";
import { usePageMock } from "../hooks/usePageMock.js";
import { showNoResults } from "../../show-no-results.js";
import { getStudentInitials } from "../../student-name.js";
import {
    authenticateAdmin,
    clearAdminAuthentication,
    isAdminAuthenticated,
} from "../auth/adminAuth.js";

const profileMockDefaults = {
    defaults: {
        name: "طالب مَدارك",
        grade: "الثاني عشر",
        goal: 95,
        about: "أسعى لتنظيم دراستي والتقدم خطوة بخطوة.",
    },
    grades: ["العاشر", "الحادي عشر", "الثاني عشر"],
};

const muted = "text-sm text-[color:var(--profile-muted)]";
const profileKey = "m-profile";
const workKey = "m-depth-work";
const subjectsUrl = import.meta.env.BASE_URL + "react/subjects";
const levelUrl = import.meta.env.BASE_URL + "react/level-analysis";
const card = "rounded-2xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] p-5 sm:p-6";
const primary = "inline-flex min-h-11 items-center rounded-xl bg-[#2459db] px-4 py-2 text-sm font-bold text-white hover:bg-[#1d46ad]";
const secondary = "inline-flex min-h-11 items-center rounded-xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] px-4 py-2 text-sm font-bold text-[color:var(--profile-accent)] hover:bg-[var(--profile-soft)]";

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
        if (data && typeof data === "object" && !Array.isArray(data)) {
            return data;
        }
    } catch {
        return {};
    }
    return {};
}

function saveText(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch {
        return false;
    }
}

function saveRecord(key, data) {
    return saveText(key, JSON.stringify(data));
}

function loadProfile(defaults) {
    const profile = readRecord(profileKey);
    if (typeof profile.name !== "string" || !profile.name.trim()) profile.name = defaults.name;
    if (!profile.grade) profile.grade = defaults.grade;
    if (profile.goal == null) profile.goal = defaults.goal;
    if (profile.about == null) profile.about = defaults.about;
    return profile;
}

function loadActivity() {
    const data = readRecord("m-features-v1");
    const activity = { tasks: 0, answers: 0, minutes: 0, bookmarks: 0 };
    if (Array.isArray(data.tasks)) {
        for (const task of data.tasks) {
            if (task && task.done) {
                activity.tasks++;
            }
        }
    }
    if (Array.isArray(data.attempts)) {
        activity.answers = data.attempts.length;
    }
    if (Array.isArray(data.bookmarks)) {
        activity.bookmarks = data.bookmarks.length;
    }
    if (Array.isArray(data.focusLogs)) {
        for (const log of data.focusLogs) {
            if (log) {
                activity.minutes += Number(log.minutes) || 0;
            }
        }
    }
    return activity;
}

function ProfileCover({ profile, country, track }) {
    const photo = profile.photo;
    const validPhoto = typeof photo === "string" &&
        ["png", "jpeg", "jpg", "webp"].some((type) => photo.startsWith("data:image/" + type + ";base64,"));

    function focusName() {
        document.getElementById("profileName").focus();
    }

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
            <button type="button" className={secondary + " cursor-pointer"} onClick={focusName}>تعديل بياناتي</button>
        </section>
    );
}

function ProfileSummary({ activity }) {
    const stats = [
        ["مهام منجزة", activity.tasks],
        ["إجابات", activity.answers],
        ["دقائق تركيز", activity.minutes],
        ["محفوظات", activity.bookmarks],
    ];

    return (
        <section className={card + " mb-4"}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-extrabold">نشاطك الدراسي</h2>
                <a href={levelUrl} className={secondary}>تحليل المستوى</a>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {stats.map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-[var(--profile-soft)] p-3 text-center">
                        <strong className="block text-xl">{value}</strong>
                        <span className={muted}>{label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

const fieldClass = "mt-1 block min-h-11 w-full rounded-xl border border-[color:var(--profile-border)] bg-[var(--profile-soft)] px-3 py-2 text-sm focus:border-blue-500 focus:outline-none";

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
        const name = document.getElementById("profileName").value.trim();
        if (!name) {
            setMessage("يرجى إدخال اسم الطالب.");
            return;
        }
        const details = readRecord(profileKey);
        details.name = name;
        details.email = document.getElementById("profileEmail").value.trim();
        details.phone = document.getElementById("profilePhone").value.trim();
        details.city = document.getElementById("profileCity").value.trim();
        details.school = document.getElementById("profileSchool").value.trim();
        details.grade = document.getElementById("profileGrade").value;
        details.goal = Number(document.getElementById("profileGoal").value);
        details.about = document.getElementById("profileAbout").value.trim();

        if (saveRecord(profileKey, details)) {
            onSave(details);
            setMessage("تم حفظ التعديلات على هذا المتصفح.");
        } else {
            setMessage("تعذّر حفظ التعديلات على هذا المتصفح.");
        }
    }

    return (
        <section className={card} aria-labelledby="profile-details-title">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-details-title" className="text-lg font-extrabold">بياناتي الشخصية</h2>
                <span className="rounded-full bg-[var(--profile-soft)] px-3 py-1 text-xs font-bold text-[color:var(--profile-accent)]">قابلة للتعديل</span>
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
                    <p className="text-sm text-[color:var(--profile-muted)]">* الحقول المطلوبة. الحفظ محلي في المتصفح فقط.</p>
                    <button type="submit" className={primary + " cursor-pointer"}>حفظ التغييرات</button>
                </div>
                <p role="status" className="text-sm font-bold text-[color:var(--profile-accent)] empty:hidden sm:col-span-2">{message}</p>
            </form>
        </section>
    );
}

function WeeklyGoal() {
    const [work, setWork] = useState(() => readRecord(workKey).profile || {});
    const [failed, setFailed] = useState(false);

    function saveGoal(name, value) {
        const allWork = readRecord(workKey);
        const updated = allWork.profile || {};
        updated[name] = value;
        allWork.profile = updated;
        setWork(updated);
        setFailed(!saveRecord(workKey, allWork));
    }

    return (
        <section className={card}>
            <h2 className="mb-3 text-lg font-bold">هدفي لهذا الأسبوع</h2>
            <label className="block text-sm" htmlFor="profile-weekly-goal">الهدف
                <input id="profile-weekly-goal" value={work.goal || ""} onChange={(event) => saveGoal("goal", event.target.value)} className={fieldClass} maxLength={130} />
            </label>
            <label className="mt-3 block text-sm" htmlFor="profile-private-note">ملاحظتي
                <textarea id="profile-private-note" value={work.note || ""} onChange={(event) => saveGoal("note", event.target.value)} className={fieldClass} rows={3} maxLength={600} />
            </label>
            {failed && <p role="status" className="mt-2 text-sm text-red-600">تعذّر الحفظ على هذا المتصفح.</p>}
        </section>
    );
}

function AcademicSettings({ darkMode, onThemeChange, goal }) {
    const [message, setMessage] = useState("");

    function changeTheme(event) {
        if (onThemeChange(event.target.checked)) {
            setMessage("");
        } else {
            setMessage("تعذّر حفظ المظهر.");
        }
    }

    return (
        <section className={card}>
            <h2 className="text-lg font-bold">إعدادات الدراسة</h2>
            <p className={muted + " mt-2"}>الهدف الدراسي: {goal}%</p>
            <label className="my-3 flex items-center gap-2 text-sm font-bold">
                <input type="checkbox" className="size-4 accent-blue-600" checked={darkMode} onChange={changeTheme} />
                تفعيل الوضع الليلي
            </label>
            {message && <p role="status" className={muted}>{message}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
                <a href={subjectsUrl} className={secondary}>موادي</a>
                <button type="button" className={secondary + " cursor-pointer"} onClick={showNoResults}>تغيير الدولة والمسار</button>
            </div>
        </section>
    );
}

const lightColors = {
    "--profile-page": "#e8edf6",
    "--profile-panel": "#fff",
    "--profile-soft": "#eef3fc",
    "--profile-border": "#dbe3f0",
    "--profile-ink": "#142847",
    "--profile-muted": "#52647a",
    "--profile-accent": "#2459db",
};

const darkColors = {
    "--profile-page": "#111b2a",
    "--profile-panel": "#19273b",
    "--profile-soft": "#20334c",
    "--profile-border": "#3a4b64",
    "--profile-ink": "#eff5ff",
    "--profile-muted": "#b5c6df",
    "--profile-accent": "#a9c7ff",
};

function ProfilePage({ mockData }) {
    const [profile, setProfile] = useState(() => loadProfile(mockData.defaults));
    const [darkMode, setDarkMode] = useState(() => readText("m-theme", "light") === "dark");
    const [activity] = useState(loadActivity);
    const country = readText("m-country", "فلسطين");
    const track = readText("m-track", "علمي");
    const colors = darkMode ? darkColors : lightColors;

    function changeTheme(enabled) {
        const theme = enabled ? "dark" : "light";
        if (!saveText("m-theme", theme)) return false;
        setDarkMode(enabled);
        return true;
    }

    return (
        <main dir="rtl" className="madarik-page min-h-screen bg-[var(--profile-page)] text-[color:var(--profile-ink)] [&_input]:scroll-mt-44" style={{ ...colors, colorScheme: darkMode ? "dark" : "light" }}>
            <div className="mx-auto max-w-7xl">
                <header className="mb-5">
                    <p className="text-sm font-bold text-[color:var(--profile-accent)]">إعداداتك وإنجازك</p>
                    <h1 className="mt-1">الملف الشخصي</h1>
                </header>
                <ProfileCover profile={profile} country={country} track={track} />
                <ProfileSummary activity={activity} />
                <div className="grid items-start gap-4 lg:grid-cols-[1.7fr_1fr]">
                    <ProfileForm profile={profile} grades={mockData.grades} onSave={setProfile} />
                    <div className="grid gap-4">
                        <WeeklyGoal />
                        <AcademicSettings darkMode={darkMode} onThemeChange={changeTheme} goal={profile.goal} />
                    </div>
                </div>
                <div className="mt-4"><AdminLogin /></div>
            </div>
        </main>
    );
}

function AdminLogin() {
    const [isAdmin, setIsAdmin] = useState(isAdminAuthenticated);
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function login(event) {
        event.preventDefault();
        if (authenticateAdmin(name.trim(), password)) {
            setIsAdmin(true);
            setMessage("تم تسجيل الدخول كمسؤول.");
            return;
        }
        setMessage("اسم المستخدم أو كلمة المرور غير صحيحة.");
    }

    function logout() {
        clearAdminAuthentication();
        setIsAdmin(false);
        setMessage("تم تسجيل الخروج.");
    }

    return (
        <section className={card + " mb-4"} aria-labelledby="admin-login-title">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 id="admin-login-title" className="text-lg font-extrabold">تسجيل دخول الإدارة</h2>
                    <p className="mt-1 text-sm text-[color:var(--profile-muted)]">الدخول التجريبي للوحة الإدارة على هذا المتصفح.</p>
                </div>
                {isAdmin && <a href={import.meta.env.BASE_URL + "react/admin-dashboard"} className={primary}>فتح لوحة الإدارة</a>}
            </div>
            {isAdmin ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p role="status" className="text-sm font-bold text-[color:var(--profile-accent)]">{message || "تم تسجيل الدخول كمسؤول."}</p>
                    <button type="button" className={secondary} onClick={logout}>تسجيل الخروج</button>
                </div>
            ) : (
                <form onSubmit={login} className="mt-4 grid gap-3 sm:grid-cols-2">
                    <label className="block text-sm font-bold" htmlFor="admin-name">اسم المستخدم
                        <input id="admin-name" className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} placeholder="اكتب اسم المستخدم" autoComplete="username" required />
                    </label>
                    <label className="block text-sm font-bold" htmlFor="admin-password">كلمة المرور
                        <input id="admin-password" className={fieldClass} type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="اكتب كلمة المرور" autoComplete="current-password" required />
                    </label>
                    <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                        <p role="status" className="text-sm font-bold text-[color:var(--profile-accent)]">{message}</p>
                        <button type="submit" className={primary}>تسجيل الدخول</button>
                    </div>
                </form>
            )}
        </section>
    );
}

export default function PersonalProfile() {
    const mockData = usePageMock("personal-profile", profileMockDefaults);
    if (!mockData) {
        return <p role="status" className="madarik-page">جاري تحميل الملف الشخصي…</p>;
    }

    const grades = Array.isArray(mockData.grades) && mockData.grades.length ? mockData.grades : profileMockDefaults.grades;
    const defaults = { ...profileMockDefaults.defaults, ...mockData.defaults };
    return <ProfilePage mockData={{ defaults, grades }} />;
}
