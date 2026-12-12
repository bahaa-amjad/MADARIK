import { useState } from "react";
import { useNavigate } from "react-router";
import { headerIconClasses } from "../../styles/tailwindClasses.js";

export default function HeaderTools({ basePath, closeMenu }) {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  function handleSearchKeyDown(event) {
    if (
      event.key !== "Enter" ||
      event.nativeEvent.isComposing ||
      event.keyCode === 229
    ) {
      return;
    }

    event.preventDefault();
    const query = searchValue.trim();
    navigate({
      pathname: "/react/curriculum-search",
      search: query ? `?q=${encodeURIComponent(query)}` : "",
    });
    closeMenu();
  }

  return (
    <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-4">
      <div>
        <input type="search" value={searchValue} onChange={(event) => setSearchValue(event.target.value)} onKeyDown={handleSearchKeyDown} placeholder="ابحث عن مادة أو درس" aria-label="ابحث عن مادة أو درس" className="bg-white text-[#1E293B] placeholder:text-[#52647A] w-40 rounded-lg border border-[#D2DCEA] p-2 text-sm xl:w-56" />
      </div>

      <div>
        <a href={basePath + "/notifications.html"} aria-label="الإشعارات" className={headerIconClasses}>
          <i data-lucide="bell" className="w-4 h-4" aria-hidden="true"></i>
        </a>
      </div>

      <div>
        <a href={basePath + "/react/personal-profile"} aria-label="الملف الشخصي" className={headerIconClasses}>
          <i data-lucide="user-round" className="w-4 h-4" aria-hidden="true"></i>
        </a>
      </div>
    </div>
  );
}
