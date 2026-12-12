import SignOutButton from "../components/auth/SignOutButton.jsx";
import PageControls from "../components/admin/PageControls.jsx";
import ContentReview from "../components/admin/ContentReview.jsx";
import { primaryButtonClasses } from "../styles/tailwindClasses.js";

const fieldClasses = "w-full rounded-lg border border-[#D2DCEA] bg-white px-3 py-2 text-[#1E293B] placeholder:text-[#52647A]";
const buttonClasses = primaryButtonClasses + " px-3";

export default function AdminDashboard() {
  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1>لوحة إدارة مدارك</h1>
          <SignOutButton className={buttonClasses + " text-sm"} />
        </div>
        <p className="mt-1 text-sm text-[#52647A]">تحكّم بالخيارات الظاهرة للطلاب، وراجع المحتوى عند الحاجة.</p>
      </header>
      <PageControls fieldClasses={fieldClasses} buttonClasses={buttonClasses} />
      <ContentReview fieldClasses={fieldClasses} buttonClasses={buttonClasses} />
    </main>
  );
}
