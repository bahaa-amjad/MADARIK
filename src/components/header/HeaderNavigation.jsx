const navLinkClasses = "flex min-h-11 items-center justify-center rounded-xl px-2 py-2 text-center font-medium leading-relaxed break-words transition-colors hover:bg-white/10 aria-[current=page]:bg-[#EAF1FF] aria-[current=page]:font-bold aria-[current=page]:text-[#2459DB] lg:min-h-8 lg:rounded-lg lg:px-1";

export default function HeaderNavigation({ pages, currentPage, menuOpen, renderLink, closeMenu }) {
  const navClasses = `${menuOpen ? "grid" : "hidden"} mt-3 max-h-[65dvh] grid-cols-2 gap-1.5 overflow-y-auto rounded-2xl border border-white/10 bg-white/5 p-2 text-sm sm:grid-cols-3 md:grid-cols-4 lg:grid lg:max-h-none lg:grid-cols-8 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:text-xs`;

  function handleNavClick(event) {
    if (event.target.closest("a")) closeMenu();
  }

  return (
    <nav id="madarik-navigation" aria-label="صفحات مدارك" onClick={handleNavClick} className={navClasses}>
      {pages.map(({ path, label }) =>
        renderLink(path, label, navLinkClasses, path === currentPage?.path)
      )}
    </nav>
  );
}
