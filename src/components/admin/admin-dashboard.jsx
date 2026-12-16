import SignOutButton from "../../auth/SignOutButton.jsx";
import PageControls from "./PageControls.jsx";
import { smallPrimaryButtonClasses } from "../../styles/tailwindClasses.js";

export default function AdminDashboard() {
  return (
    <main dir="rtl" className="madarik-page">
      <header className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1>لوحة إدارة مدارك</h1>
          <SignOutButton className={smallPrimaryButtonClasses} />
        </div>
        <p className="mt-1 text-sm text-muted">تحكّم بالخيارات الظاهرة للطلاب.</p>
      </header>
      <PageControls />
    </main>
  );
}
