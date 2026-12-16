import { Link } from "react-router";

export default function HeaderNavigation({ pages, activePath, menuOpen, closeMenu }) {
  return (
    <nav id="madarik-navigation" aria-label="صفحات مدارك" data-open={menuOpen}>
      {pages.map(({ path, label }) => (
        <Link key={path} to={path} onClick={closeMenu} aria-current={path.toLowerCase() === activePath ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
