import { Link, useNavigate } from "react-router";
import { headerIconClasses } from "../../styles/tailwindClasses.js";

export default function HeaderTools({ closeMenu }) {
  const navigate = useNavigate();
  function search(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const query = form.get("query").trim();
    const url = "/react/curriculum-search";
    navigate(query ? url + "?q=" + encodeURIComponent(query) : url);
    closeMenu();
  }

  return (
    <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-4">
      <form onSubmit={search}>
        <input type="search" name="query" placeholder="ابحث عن مادة أو درس" aria-label="ابحث عن مادة أو درس" className="w-40 rounded-lg border border-line bg-white p-2 text-sm text-ink placeholder:text-muted xl:w-56" />
      </form>

      <Link to="/react/notifications" aria-label="الإشعارات" className={headerIconClasses}><i data-lucide="bell" className="h-4 w-4" aria-hidden="true"></i></Link>
      <Link to="/react/personal-profile" aria-label="الملف الشخصي" className={headerIconClasses}><i data-lucide="user-round" className="h-4 w-4" aria-hidden="true"></i></Link>
    </div>
  );
}
