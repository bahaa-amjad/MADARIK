import { useState } from "react";

const secondary = "inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-profile-border bg-profile-panel px-4 py-2 text-sm font-bold text-profile-accent hover:bg-profile-soft disabled:cursor-default disabled:opacity-50";
const allowedImages = ["image/png", "image/jpeg", "image/webp"];

export function isSavedProfilePhoto(photo) {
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
        <label className="flex cursor-pointer items-center justify-between gap-4 border-t border-profile-border py-3">
            <span>
                <strong className="block text-sm">{label}</strong>
                <span className="mt-1 block text-sm leading-relaxed text-profile-muted">{description}</span>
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
                <label className={secondary + " focus-within:outline-2 focus-within:outline-blue-500"}>
                    تغيير الصورة
                    <input type="file" aria-label="تغيير الصورة" accept="image/png,image/jpeg,image/webp" onChange={changePhoto} disabled={loading} className="sr-only" />
                </label>
                <button type="button" className={secondary} onClick={removePhoto} disabled={loading}>إزالة الصورة</button>
            </div>
            <p className="mt-2 text-sm text-profile-muted">الصورة محلية فقط، بحد أقصى 900 كيلوبايت.</p>
            <p role="status" className="mt-2 text-sm font-bold text-profile-accent empty:hidden">{message}</p>
        </div>
    );
}

export default function ProfileSettings({ profile, darkMode, onThemeChange, onSave }) {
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
        <section aria-labelledby="profile-settings-title" className="rounded-2xl border border-profile-border bg-profile-panel p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="profile-settings-title" className="text-lg font-extrabold">مظهر الحساب وتفضيلاتي</h2>
                <span className="rounded-full bg-profile-soft px-3 py-1 text-xs font-bold text-profile-muted">إعدادات تجريبية</span>
            </div>
            <PhotoSettings onSave={onSave} />
            <Preference label="تفعيل الوضع الليلي" description="عرض مريح في الإضاءة المنخفضة." checked={darkMode} onChange={changeTheme} />
            <Preference label="تنبيهات الدراسة" description="تفضيل لتنبيهات الدراسة داخل الموقع." checked={profile.notifications !== false} onChange={(checked) => savePreference("notifications", checked)} />
            <Preference label="تقرير الإنجاز الأسبوعي" description="تفضيل محفوظ؛ التقارير الفعلية ستضاف لاحقًا." checked={profile.weeklyReport !== false} onChange={(checked) => savePreference("weeklyReport", checked)} />
            <p role="status" className="text-sm font-bold text-profile-accent empty:hidden">{message}</p>
        </section>
    );
}
