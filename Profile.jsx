import { useState } from "react";
import { createRoot } from "react-dom/client";
import { getStudentInitials } from "./student-name.js";
import ProfileTools from "./ProfileTools.jsx";
import ProfileSettings, { isSavedProfilePhoto } from "./ProfileSettings.jsx";
import ProfileProgress, { ProfileDemoStats } from "./ProfileProgress.jsx";

const profileKey = "m-profile";
const workKey = "m-depth-work";
const subjectsUrl = "/react/subjects";
const levelUrl = "/react/level-analysis";
const card = "rounded-2xl border border-profile-border bg-profile-panel p-5 sm:p-6";
const primary = "inline-flex min-h-11 items-center rounded-xl bg-[#2459db] px-4 py-2 text-sm font-bold text-white hover:bg-[#1d46ad]";
const secondary = "inline-flex min-h-11 items-center rounded-xl border border-profile-border bg-profile-panel px-4 py-2 text-sm font-bold text-profile-accent hover:bg-profile-soft";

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
    // نخزن البيانات على هذا الجهاز بنفس المفاتيح الموجودة في النموذج.
    return saveText(key, JSON.stringify(data));
}

function loadProfile() {
    const profile = readRecord(profileKey);
    if (typeof profile.name !== "string" || !profile.name.trim()) {
        profile.name = "طالب مَدارك";
    }
    if (!profile.grade) {
        profile.grade = "الثاني عشر";
    }
    if (profile.goal == null) {
        profile.goal = 95;
    }
    if (profile.about == null) {
        profile.about = "أسعى لتنظيم دراستي والتقدم خطوة بخطوة.";
    }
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

function loadWallet() {
    const wallet = readRecord("m-rewards-v1");
    const now = new Date();
    let startYear = now.getFullYear();
    if (now.getMonth() < 7) {
        startYear--;
    }
    const season = startYear + "/" + (startYear + 1);
    let points = 0;

    if (Array.isArray(wallet.ledger)) {
        for (const reward of wallet.ledger) {
            if (reward && reward.season === season && Number(reward.points) > 0) {
                points += Number(reward.points);
            }
        }
    }

    return {
        cups: Number(wallet.cups) || 0,
        dinars: Number(wallet.dinars) || 0,
        gold: Number(wallet.gold) || 0,
        points,
    };
}

function readSubjectProgress(country, track) {
    let names = ["اللغة العربية", "التاريخ", "الجغرافيا"];
    if (track === "علمي") {
        names = ["رياضيات", "فيزياء", "كيمياء"];
        if (country === "فلسطين") {
            const religion = readText("m-religion-subject", "التربية الإسلامية");
            names.push("العلوم الحياتية", "اللغة العربية", "اللغة الإنجليزية", religion, "تكنولوجيا المعلومات");
        }
    }

    const board = readRecord("m-subject-board-v1");
    const savedSubjects = board.per || {};
    const subjects = [];
    // في النموذج لكل مادة ثلاث وحدات، وفي كل وحدة ثلاثة دروس.
    const lessonsPerSubject = 9;
    for (const name of names) {
        const subject = savedSubjects[name];
        const completed = [];
        if (subject && Array.isArray(subject.completed)) {
            for (const lesson of subject.completed) {
                if (typeof lesson === "string" && lesson.includes("::") && !completed.includes(lesson)) {
                    completed.push(lesson);
                }
            }
        }
        let percent = 100;
        if (completed.length < lessonsPerSubject) {
            percent = Math.round(completed.length * 100 / lessonsPerSubject);
        }
        subjects.push({ name, percent });
    }
    return subjects;
}

function UnavailableAction({ children, buttonClass }) {
    const [showMessage, setShowMessage] = useState(false);
    return (
        <div>
            <button className={buttonClass + " cursor-pointer"} type="button" onClick={() => setShowMessage(true)}>{children}</button>
            {showMessage && (
                <p role="status" className="mt-2 w-fit rounded-lg bg-profile-panel px-3 py-2 text-sm font-bold text-profile-ink">ما في نتائج</p>
            )}
        </div>
    );
}

function ProfileAvatar({ profile }) {
    if (isSavedProfilePhoto(profile.photo)) {
        return <img src={profile.photo} alt="الصورة الشخصية" className="size-20 shrink-0 rounded-[22px] border-2 border-white/50 object-cover sm:size-24" />;
    }

    const initials = getStudentInitials(profile.name);
    return <span aria-hidden="true" className="grid size-20 shrink-0 place-items-center rounded-[22px] border-2 border-white/40 bg-white/20 text-3xl font-extrabold sm:size-24">{initials}</span>;
}

function ProfileCover({ profile, country, track }) {
    let school = "لم تحدد مدرسة بعد";
    if (profile.school) {
        school = profile.school;
    }
    if (profile.city) {
        school += " • " + profile.city;
    }

    let term = "التوجيهي";
    if (country === "مصر") {
        term = "الثانوية العامة";
    }

    function focusName() {
        document.getElementById("profileName").focus();
    }

    return (
        <section className="mb-4 flex flex-wrap items-center justify-between gap-5 rounded-[22px] bg-linear-to-bl from-[#123764] via-[#245a91] to-[#227b92] p-5 text-white sm:p-8">
            <div className="flex min-w-0 items-center gap-4">
                <ProfileAvatar profile={profile} />
                <div className="min-w-0 wrap-break-word">
                    <span className="inline-block rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-bold">ملف الطالب</span>
                    <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">{profile.name}</h2>
                    <p className="mt-2 text-sm text-blue-50">{profile.grade} • {term} • {country} / {track}</p>
                    <p className="mt-1 text-sm text-blue-50">{school}</p>
                </div>
            </div>
            <div className="flex flex-wrap items-start gap-2">
                <button type="button" className={secondary + " cursor-pointer"} onClick={focusName}>تعديل بياناتي</button>
                <UnavailableAction buttonClass={secondary}>تغيير المسار</UnavailableAction>
            </div>
        </section>
    );
}

function ProfileSummary({ activity, wallet }) {
    return (
        <div className="mb-4 grid gap-3">
            <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-profile-border bg-profile-warm p-4 sm:p-5">
                <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-2xl">🏆</span>
                    <div>
                        <h2 className="font-extrabold">محفظة إنجازاتي</h2>
                        <p className="mt-1 text-sm leading-relaxed text-profile-muted">{wallet.cups} كأس · {wallet.dinars} دينار افتراضي · {wallet.gold} ذهب · {wallet.points} نقطة لهذا الموسم</p>
                    </div>
                </div>
                <UnavailableAction buttonClass={secondary}>افتح المحفظة</UnavailableAction>
            </section>
            <section className={card + " flex flex-wrap items-center justify-between gap-3"}>
                <div>
                    <h2 className="font-extrabold">نشاطك المسجل فعليًا</h2>
                    <p className="mt-1 text-sm leading-relaxed text-profile-muted">{activity.tasks} مهمة منجزة · {activity.answers} إجابة · {activity.minutes} دقيقة تركيز</p>
                </div>
                <a href={levelUrl} className={secondary}>افتح تحليل المستوى</a>
            </section>
        </div>
    );
}

const fieldClass = "mt-1 block min-h-11 w-full rounded-xl border border-profile-border bg-profile-soft px-3 py-2 text-sm focus:border-blue-500 focus:outline-none";

function ProfileField({ id, name, label, type = "text", value, maxLength, placeholder, required, direction }) {
    return (
        <label className="block text-sm font-bold" htmlFor={id}>
            {label}
            <input id={id} className={fieldClass} type={type} name={name} defaultValue={value} maxLength={maxLength} placeholder={placeholder} required={required} dir={direction} />
        </label>
    );
}

function ProfileForm({ profile, country, track, onSave }) {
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
                <span className="rounded-full bg-profile-soft px-3 py-1 text-xs font-bold text-profile-accent">قابلة للتعديل</span>
            </div>
            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
                <ProfileField id="profileName" name="name" label="الاسم المعروض *" value={profile.name} maxLength={60} placeholder="اكتب اسمك" required />
                <ProfileField id="profileEmail" name="email" label="البريد الإلكتروني" type="email" value={profile.email} maxLength={100} placeholder="student@example.com" direction="ltr" />
                <ProfileField id="profilePhone" name="phone" label="رقم الهاتف (اختياري)" type="tel" value={profile.phone} maxLength={25} placeholder="+970 ..." direction="ltr" />
                <ProfileField id="profileCity" name="city" label="المدينة" value={profile.city} maxLength={55} placeholder="مثال: نابلس" />
                <ProfileField id="profileSchool" name="school" label="المدرسة" value={profile.school} maxLength={90} placeholder="اسم المدرسة" />
                <label className="block text-sm font-bold" htmlFor="profileGrade">الصف الدراسي
                    <select id="profileGrade" name="grade" className={fieldClass} defaultValue={profile.grade}>
                        <option>العاشر</option><option>الحادي عشر</option><option>الثاني عشر</option>
                    </select>
                </label>
                <label className="block text-sm font-bold" htmlFor="profileGoal">الهدف الدراسي (%)
                    <input id="profileGoal" name="goal" className={fieldClass} type="number" min="1" max="100" step="any" defaultValue={profile.goal} required />
                </label>
                <div className="rounded-xl border border-profile-border bg-profile-soft px-3 py-2 text-sm">
                    <p className="font-bold">الدولة والمسار</p>
                    <p className="mt-1">{country} • {track}</p>
                </div>
                <label className="block text-sm font-bold sm:col-span-2" htmlFor="profileAbout">نبذة عني
                    <textarea id="profileAbout" name="about" className={fieldClass} rows={3} maxLength={350} defaultValue={profile.about} placeholder="حدثنا عن طموحاتك الدراسية..." />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
                    <p className="text-sm text-profile-muted">* الحقول المطلوبة. الحفظ محلي في المتصفح فقط.</p>
                    <button type="submit" className={primary + " cursor-pointer"}>حفظ التغييرات</button>
                </div>
                <p role="status" className="text-sm font-bold text-profile-accent empty:hidden sm:col-span-2">{message}</p>
            </form>
        </section>
    );
}

function ProfilePage({ activity, wallet, country, track, subjects }) {
    const [profile, setProfile] = useState(loadProfile);
    const [darkMode, setDarkMode] = useState(initialDarkMode);

    function saveProfileSetting(name, value) {
        const details = loadProfile();
        details[name] = value;
        if (!saveRecord(profileKey, details)) {
            return false;
        }
        setProfile(details);
        return true;
    }

    function changeTheme(enabled) {
        let theme = "light";
        if (enabled) {
            theme = "dark";
        }
        if (!saveText("m-theme", theme)) {
            return false;
        }

        document.documentElement.classList.toggle("profile-dark", enabled);
        setDarkMode(enabled);
        return true;
    }

    function readWork() {
        return readRecord(workKey).profile || {};
    }

    function saveWork(profileWork) {
        const work = readRecord(workKey);
        work.profile = profileWork;
        return saveRecord(workKey, work);
    }

    return (
        <>
            <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p className="text-sm font-bold text-profile-accent">حسابي / الإعدادات</p>
                    <h1 className="mt-2 text-3xl font-extrabold">الملف الشخصي</h1>
                    <p className="mt-2 text-sm text-profile-muted">مساحتك الخاصة: بياناتك، مسارك الدراسي، أهدافك وإنجازاتك.</p>
                </div>
                <a href={subjectsUrl} className={secondary}>الذهاب إلى موادي</a>
            </header>
            <ProfileTools activity={activity} subjectCount={subjects.length} subjectsUrl={subjectsUrl} levelUrl={levelUrl} readWork={readWork} saveWork={saveWork} />
            <ProfileCover profile={profile} country={country} track={track} />
            <ProfileSummary activity={activity} wallet={wallet} />
            <ProfileDemoStats />
            <div className="grid items-start gap-4 lg:grid-cols-[1.7fr_1fr]">
                <div className="grid gap-4">
                    <ProfileForm profile={profile} country={country} track={track} onSave={setProfile} />
                    <ProfileSettings profile={profile} darkMode={darkMode} onThemeChange={changeTheme} onSave={saveProfileSetting} />
                </div>
                <ProfileProgress
                    subjects={subjects}
                    subjectsUrl={subjectsUrl}
                    country={country}
                    track={track}
                    goal={profile.goal}
                    changeTrack={<UnavailableAction buttonClass={secondary}>تغيير الدولة والمسار</UnavailableAction>}
                />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-profile-muted">البيانات والصورة محفوظة في هذا المتصفح فقط.</p>
        </>
    );
}

const initialDarkMode = readText("m-theme", "light") === "dark";
document.documentElement.classList.toggle("profile-dark", initialDarkMode);
const activity = loadActivity();
const wallet = loadWallet();
const country = readText("m-country", "فلسطين");
const track = readText("m-track", "علمي");
const subjects = readSubjectProgress(country, track);
const root = document.getElementById("profile-root");
createRoot(root).render(<ProfilePage activity={activity} wallet={wallet} country={country} track={track} subjects={subjects} />);
