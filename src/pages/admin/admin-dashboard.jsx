import SignOutButton from "../../auth/SignOutButton.jsx";
import PageControls from "./PageControls.jsx";
import { primaryButtonClasses } from "../../styles/tailwindClasses.js";

const buttonClasses = primaryButtonClasses + " px-3";

export default function AdminDashboard() {
  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1>لوحة إدارة مدارك</h1>
          <SignOutButton className={buttonClasses + " text-sm"} />
        </div>
        <p className="mt-1 text-sm text-[#52647A]">تحكّم بالخيارات الظاهرة للطلاب.</p>
      </header>
      <PageControls buttonClasses={buttonClasses} />
    </main>
  );
}
