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
    // نخزن البيانات على هذا الجهاز بنفس المفاتيح الموجودة في النموذج.
    return saveText(key, JSON.stringify(data));
}

function loadProfile(defaults) {
    const profile = readRecord(profileKey);
    if (typeof profile.name !== "string" || !profile.name.trim()) {
        profile.name = defaults.name;
    }
    if (!profile.grade) {
        profile.grade = defaults.grade;
    }
    if (profile.goal == null) {
        profile.goal = defaults.goal;
    }
    if (profile.about == null) {
        profile.about = defaults.about;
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
    return (
        <button className={buttonClass + " cursor-pointer"} type="button" onClick={showNoResults}>
            {children}
        </button>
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
            <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[color:var(--profile-border)] bg-[var(--profile-warm)] p-4 sm:p-5">
                <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="text-2xl">🏆</span>
                    <div>
                        <h2 className="font-extrabold">محفظة إنجازاتي</h2>
                        <p className="mt-1 text-sm leading-relaxed text-[color:var(--profile-muted)]">{wallet.cups} كأس · {wallet.dinars} دينار افتراضي · {wallet.gold} ذهب · {wallet.points} نقطة لهذا الموسم</p>
                    </div>
                </div>
                <UnavailableAction buttonClass={secondary}>افتح المحفظة</UnavailableAction>
            </section>
            <section className={card + " flex flex-wrap items-center justify-between gap-3"}>
                <div>
                    <h2 className="font-extrabold">نشاطك المسجل فعليًا</h2>
                    <p className="mt-1 text-sm leading-relaxed text-[color:var(--profile-muted)]">{activity.tasks} مهمة منجزة · {activity.answers} إجابة · {activity.minutes} دقيقة تركيز</p>
                </div>
                <a href={levelUrl} className={secondary}>افتح تحليل المستوى</a>
            </section>
        </div>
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

function ProfileForm({ profile, country, track, grades, onSave }) {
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
                <div className="rounded-xl border border-[color:var(--profile-border)] bg-[var(--profile-soft)] px-3 py-2 text-sm">
                    <p className="font-bold">الدولة والمسار</p>
                    <p className="mt-1">{country} • {track}</p>
                </div>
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

// خطة الطالب والهدف الأسبوعي

const panel = "rounded-2xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] p-5";
const link = "inline-flex min-h-11 items-center rounded-xl bg-[var(--profile-soft)] px-3 py-2 text-sm font-bold text-[color:var(--profile-accent)] hover:bg-[var(--profile-soft)]";
const field = "mt-1 w-full rounded-xl border border-[color:var(--profile-border)] bg-[var(--profile-soft)] px-3 py-2.5 text-sm text-[color:var(--profile-ink)] focus:border-blue-500 focus:outline-none";
const steps = [
    "راجع معلومات الملف الشخصي",
    "حدد هدفًا أسبوعيًا للدراسة",
    "عدّل تفضيلات الواجهة",
];

function Overview({ activity, subjectCount }) {
    return (
        <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
            <section className="flex items-start gap-4 rounded-2xl border border-[color:var(--profile-border)] bg-linear-to-bl from-[var(--profile-soft)] to-[var(--profile-panel)] p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] text-xl" aria-hidden="true">👤</span>
                <div>
                    <h2 className="text-lg font-extrabold">ملفك وخطتك الشخصية</h2>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--profile-muted)]">أكمل بيانات الملف وعدّل أهدافك الشخصية وتفضيلات الدراسة دون مشاركة تفاصيل شخصية مع طلاب آخرين.</p>
                    <p className="mt-2 text-sm font-bold text-[color:var(--profile-accent)]">احفظ اسمًا تجريبيًا ولا تضف معلومات حساسة.</p>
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
        <div className="grid min-h-24 content-center gap-1 rounded-2xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] p-2 text-center sm:p-3">
            <strong className="text-2xl">{value}</strong>
            <span className="text-xs leading-relaxed text-[color:var(--profile-muted)] sm:text-sm">{label}</span>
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
            <label key={steps[index]} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-[color:var(--profile-border)] bg-[var(--profile-soft)] px-3 py-2 text-sm">
                <input type="checkbox" checked={checked} onChange={() => onCheck(index)} className="size-4 shrink-0 accent-blue-600" />
                <span>{steps[index]}</span>
            </label>
        );
    }

    return (
        <section className={"compact-disclosure " + panel}>
            <h2 className="flex flex-wrap items-center justify-between gap-2 font-bold ">
                <span>خطوات استخدام الصفحة</span>
                <span dir="rtl" className="step-counter"><bdi>{completed}</bdi> من <bdi>{steps.length}</bdi> خطوات</span>
            </h2>
            <div className="mt-3 grid gap-2">{rows}</div>
            <div className="mt-3 flex flex-wrap gap-2">
                <a href={subjectsUrl} className={link}>موادي</a>
                <a href={levelUrl} className={link}>تحليل المستوى</a>
            </div>
            <div className="mt-4 border-t border-[color:var(--profile-border)] pt-3">
                <h3 className="text-sm font-bold">خصوصية الطالب</h3>
                <p className="mt-1 text-sm leading-relaxed text-[color:var(--profile-muted)]">البيانات محفوظة في هذا المتصفح، ولا يشاركها مَدارك مع الطلاب الآخرين.</p>
            </div>
        </section>
    );
}

function WeeklyGoal({ goal, note, onChange, failed }) {
    return (
        <section className={"compact-disclosure " + panel}>
            <h2 className="font-bold ">هدفي في هذا القسم</h2>
            <div className="mt-2">
            <p className="mb-3 text-sm leading-relaxed text-[color:var(--profile-muted)]">سجّل هدفًا واضحًا أو ملاحظة خاصة بك. سيُحفظ على هذا الجهاز.</p>
            <label className="block text-sm text-[color:var(--profile-muted)]" htmlFor="profile-weekly-goal">هدفي لهذا الأسبوع
                <input id="profile-weekly-goal" value={goal} onChange={(event) => onChange("goal", event.target.value)} className={field} maxLength={130} placeholder="مثال: أراجع 3 عناصر" />
            </label>
            <label className="mt-3 block text-sm text-[color:var(--profile-muted)]" htmlFor="profile-private-note">ملاحظاتي
                <textarea id="profile-private-note" value={note} onChange={(event) => onChange("note", event.target.value)} className={field} rows={3} maxLength={600} placeholder="اكتب ملاحظة قصيرة..." />
            </label>
            {failed && <p role="status" className="mt-2 text-sm font-bold text-red-700">تعذّر الحفظ على هذا المتصفح.</p>}
            </div>
        </section>
    );
}

function ProfileTools({ activity, subjectCount, subjectsUrl, levelUrl, readWork, saveWork }) {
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

// الصورة الشخصية والتفضيلات

const photoButton = secondary + " cursor-pointer disabled:cursor-default disabled:opacity-50";
const allowedImages = ["image/png", "image/jpeg", "image/webp"];

function isSavedProfilePhoto(photo) {
    if (typeof photo !== "string") {
        return false;
    }

    // رابط الصورة يبدأ بنوعها ثم تأتي بياناتها بعد الفاصلة.
    const parts = photo.split(",", 2);
    if (parts.length !== 2) {
        return false;
    }

    const header = parts[0].toLowerCase();
    if (header === "data:image/jpg;base64") {
        return true;
    }
    for (const type of allowedImages) {
        if (header === "data:" + type + ";base64") {
            return true;
        }
    }
    return false;
}

function Preference({ label, description, checked, onChange }) {
    return (
        <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-[color:var(--profile-border)] py-3">
            <span>
                <strong className="block text-sm">{label}</strong>
                <span className="mt-1 block text-sm leading-relaxed text-[color:var(--profile-muted)]">{description}</span>
            </span>
            <input type="checkbox" aria-label={label} checked={checked} onChange={(event) => onChange(event.target.checked)} className="size-5 shrink-0 accent-blue-600" />
        </label>
    );
}

function PhotoSettings({ onSave }) {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function changePhoto(event) {
        const file = event.target.files[0];
        event.target.value = "";

        if (!file) {
            return;
        }
        if (!allowedImages.includes(file.type)) {
            setMessage("يرجى اختيار صورة JPG أو PNG أو WebP.");
            return;
        }
        if (file.size > 900 * 1024) {
            setMessage("الصورة كبيرة؛ الحد الأقصى 900 كيلوبايت.");
            return;
        }

        // يقرأ المتصفح الصورة كرابط يمكن حفظه محليًا مع بيانات الطالب.
        const reader = new FileReader();
        setLoading(true);
        reader.onload = () => {
            if (onSave("photo", reader.result)) {
                setMessage("تم تحديث الصورة الشخصية.");
            } else {
                setMessage("تعذّر حفظ الصورة الشخصية.");
            }
            setLoading(false);
        };
        reader.onerror = () => {
            setMessage("تعذّرت قراءة الصورة.");
            setLoading(false);
        };
        reader.readAsDataURL(file);
    }

    function removePhoto() {
        if (onSave("photo", "")) {
            setMessage("تمت إزالة الصورة الشخصية.");
        } else {
            setMessage("تعذّرت إزالة الصورة الشخصية.");
        }
    }

    return (
        <div className="my-3">
            <h3 className="text-sm font-bold">الصورة الشخصية</h3>
            <div className="mt-2 flex flex-wrap gap-2">
                <label className={photoButton + " focus-within:outline-2 focus-within:outline-blue-500"}>
                    تغيير الصورة
                    <input type="file" aria-label="تغيير الصورة" accept="image/png,image/jpeg,image/webp" onChange={changePhoto} disabled={loading} className="sr-only" />
                </label>
                <button type="button" className={photoButton} onClick={removePhoto} disabled={loading}>إزالة الصورة</button>
            </div>
            <p className="mt-2 text-sm text-[color:var(--profile-muted)]">الصورة محلية فقط، بحد أقصى 900 كيلوبايت.</p>
            <p role="status" className="mt-2 text-sm font-bold text-[color:var(--profile-accent)] empty:hidden">{message}</p>
        </div>
    );
}

function ProfileSettings({ profile, darkMode, onThemeChange, onSave }) {
    const [message, setMessage] = useState("");

    function savePreference(name, checked) {
        if (onSave(name, checked)) {
            setMessage("تم حفظ التفضيل على هذا المتصفح.");
        } else {
            setMessage("تعذّر حفظ التفضيل على هذا المتصفح.");
        }
    }

    function changeTheme(checked) {
        if (onThemeChange(checked)) {
            setMessage("تم حفظ المظهر على هذا المتصفح.");
        } else {
            setMessage("تعذّر حفظ المظهر على هذا المتصفح.");
        }
    }

    return (
        <section aria-labelledby="profile-settings-title" className="rounded-2xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-settings-title" className="text-lg font-extrabold">مظهر الحساب وتفضيلاتي</h2>
                <span className="rounded-full bg-[var(--profile-soft)] px-3 py-1 text-xs font-bold text-[color:var(--profile-muted)]">إعدادات تجريبية</span>
            </div>
            <PhotoSettings onSave={onSave} />
            <Preference label="تفعيل الوضع الليلي" description="عرض مريح في الإضاءة المنخفضة." checked={darkMode} onChange={changeTheme} />
            <Preference label="تنبيهات الدراسة" description="تفضيل لتنبيهات الدراسة داخل الموقع." checked={profile.notifications !== false} onChange={(checked) => savePreference("notifications", checked)} />
            <Preference label="تقرير الإنجاز الأسبوعي" description="تفضيل محفوظ؛ التقارير الفعلية ستضاف لاحقًا." checked={profile.weeklyReport !== false} onChange={(checked) => savePreference("weeklyReport", checked)} />
            <p role="status" className="text-sm font-bold text-[color:var(--profile-accent)] empty:hidden">{message}</p>
        </section>
    );
}

// التقدّم والإنجازات والحساب الدراسي

const badge = "w-fit rounded-full bg-[var(--profile-soft)] px-3 py-1 text-xs font-bold text-[color:var(--profile-muted)]";

function ProfileDemoStats() {
    return (
        <section aria-label="مثال على ملخّص الإنجاز" className="mb-4">
            <p className="mb-2 text-sm font-bold text-[color:var(--profile-muted)]">أرقام توضيحية من النموذج</p>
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
        <div className="flex items-center gap-3 rounded-2xl border border-[color:var(--profile-border)] bg-[var(--profile-panel)] p-3 sm:p-4">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--profile-soft)] text-[color:var(--profile-accent)]">{icon}</span>
            <div>
                <p className="text-lg font-extrabold">{value}</p>
                <p className="text-xs leading-relaxed text-[color:var(--profile-muted)]">{label}</p>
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
                <progress aria-label={subject.name} className="block h-2.5 w-full overflow-hidden rounded-full bg-[var(--profile-soft)] [&::-webkit-progress-bar]:bg-[var(--profile-soft)] [&::-webkit-progress-value]:bg-blue-600 [&::-moz-progress-bar]:bg-blue-600" max="100" value={subject.percent} />
            </li>
        );
    }

    return (
        <section aria-labelledby="profile-progress-title" className={card}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-progress-title" className="font-extrabold">تقدمي في موادي</h2>
                <a href={subjectsUrl} className="inline-flex min-h-11 items-center text-sm font-bold text-[color:var(--profile-accent)] hover:underline">جميع المواد <span aria-hidden="true">←</span></a>
            </div>
            <ul className="mt-2 grid gap-3">{rows}</ul>
            <p className="mt-4 rounded-xl bg-[var(--profile-soft)] p-3 text-sm leading-relaxed text-[color:var(--profile-muted)]">النسب مبنية على الدروس المحفوظة في النموذج التجريبي على هذا الجهاز.</p>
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
            <div className="mt-4 border-t border-[color:var(--profile-border)] pt-4">
                <h3 className="font-bold">نشاطي الأخير</h3>
                <ul className="mt-3 grid gap-3 text-sm">
                    <li><strong>أنهيت تدريبًا قصيرًا</strong><p className="text-[color:var(--profile-muted)]">مثال توضيحي • رياضيات</p></li>
                    <li><strong>راجعت إحدى الوحدات</strong><p className="text-[color:var(--profile-muted)]">مثال توضيحي • التفاضل</p></li>
                    <li><strong>حصلت على شارة النشاط</strong><p className="text-[color:var(--profile-muted)]">بيانات تجريبية للواجهة</p></li>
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
            <div className="my-3 rounded-xl bg-[var(--profile-soft)] p-3 text-sm">
                <p className="font-bold">{country} • المسار {track}</p>
                <p className="mt-1 text-[color:var(--profile-muted)]">العام الدراسي 2026 / 2027 (تجريبي)</p>
            </div>
            <div className="mb-3 flex flex-wrap items-start justify-between gap-2 text-sm">
                <div>
                    <p className="font-bold">هدفي هذا العام</p>
                    <p className="mt-1 text-[color:var(--profile-muted)]">الوصول إلى معدل {goal}%</p>
                </div>
                <span className={badge}>🎯 هدف شخصي</span>
            </div>
            {changeTrack}
        </section>
    );
}

function ProfileProgress({ subjects, subjectsUrl, country, track, goal, changeTrack }) {
    return (
        <aside aria-label="التقدم والحساب الدراسي" className="grid gap-4">
            <SubjectProgress subjects={subjects} subjectsUrl={subjectsUrl} />
            <ProfileAchievements />
            <AcademicAccount country={country} track={track} goal={goal} changeTrack={changeTrack} />
        </aside>
    );
}

const lightColors = {
    "--profile-page": "#e8edf6",
    "--profile-panel": "#fff",
    "--profile-soft": "#eef3fc",
    "--profile-warm": "#fffbeb",
    "--profile-border": "#dbe3f0",
    "--profile-ink": "#142847",
    "--profile-muted": "#52647a",
    "--profile-accent": "#2459db",
};

const darkColors = {
    "--profile-page": "#111b2a",
    "--profile-panel": "#19273b",
    "--profile-soft": "#20334c",
    "--profile-warm": "#342d28",
    "--profile-border": "#3a4b64",
    "--profile-ink": "#eff5ff",
    "--profile-muted": "#b5c6df",
    "--profile-accent": "#a9c7ff",
};

function ProfilePage({ activity, wallet, country, track, subjects, mockData }) {
    const [profile, setProfile] = useState(() => loadProfile(mockData.defaults));
    const [darkMode, setDarkMode] = useState(() => readText("m-theme", "light") === "dark");

    function saveProfileSetting(name, value) {
        const details = loadProfile(mockData.defaults);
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
        <main dir="rtl" className="madarik-page min-h-screen bg-[var(--profile-page)] text-[color:var(--profile-ink)] [&_input]:scroll-mt-44" style={{ ...(darkMode ? darkColors : lightColors), colorScheme: darkMode ? "dark" : "light" }}>
          <div className="mx-auto max-w-7xl">
            <header className="mb-5">
              <p className="text-sm font-bold text-[color:var(--profile-accent)]">إعداداتك وإنجازك</p>
              <h1 className="mt-1 text-[color:var(--profile-ink)]">الملف الشخصي</h1>
            </header>
            <AdminLogin />
            <ProfileTools activity={activity} subjectCount={subjects.length} subjectsUrl={subjectsUrl} levelUrl={levelUrl} readWork={readWork} saveWork={saveWork} />
            <ProfileCover profile={profile} country={country} track={track} />
            <ProfileSummary activity={activity} wallet={wallet} />
            <ProfileDemoStats />
            <div className="grid items-start gap-4 lg:grid-cols-[1.7fr_1fr]">
                <div className="grid gap-4">
                    <ProfileForm profile={profile} country={country} track={track} grades={mockData.grades} onSave={setProfile} />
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
            <p className="mt-4 text-sm leading-relaxed text-[color:var(--profile-muted)]">البيانات والصورة محفوظة في هذا المتصفح فقط.</p>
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
    const [data] = useState(() => {
        const country = readText("m-country", "فلسطين");
        const track = readText("m-track", "علمي");
        return {
            country,
            track,
            activity: loadActivity(),
            wallet: loadWallet(),
            subjects: readSubjectProgress(country, track),
        };
    });
    if (!mockData) {
        return <p role="status" className="px-4 pt-24 md:pt-44">جاري تحميل الملف الشخصي…</p>;
    }

    return <ProfilePage {...data} mockData={mockData} />;
}
