import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";
import "../styles/header.css";

const ROUTES = [
  ["home", "/"],
  ["listings", "/listings"],
  ["planner", "/planner"],
  ["about", "/about"],
  ["contact", "/contact"],
];

export default function Header() {
  const { t, toggle, isAr } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const scrolled = useScrolled(10);
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const { pathname } = useLocation();

  // القائمة بتقفل لوحدها: سكرول، تغيير صفحة، Escape، أو ضغط براها.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const onDown = (e) => { if (headerRef.current && !headerRef.current.contains(e.target)) close(); };
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={"header " + (scrolled ? "is-scrolled" : "")} ref={headerRef}>
      <div className="container header__inner">
        <Link to="/" className="header__brand" onClick={() => setOpen(false)}>
          <span className="header__mark" aria-hidden="true">أ</span>
          <span>
            <strong>{t.common.agencyName}</strong>
            <small>{t.common.agencySuffix}</small>
          </span>
        </Link>

        <nav className={"header__nav " + (open ? "is-open" : "")}>
          {ROUTES.map(([key, to]) => (
            <NavLink
              key={key}
              to={to}
              end={to === "/"}
              className={({ isActive }) => "header__link " + (isActive ? "is-active" : "")}
              onClick={() => setOpen(false)}
            >
              {t.nav[key]}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn--primary header__nav-cta" onClick={() => setOpen(false)}>
            {t.common.requestVisit}
          </Link>
        </nav>

        <div className="header__tools">
          <button type="button" className="header__icon" onClick={toggle} aria-label={t.common.langLabel}>
            <span className="header__lang-full">{t.common.langLabel}</span>
            <span className="header__lang-short">{isAr ? "EN" : "ع"}</span>
          </button>
          <button
            type="button"
            className="header__icon header__icon--round"
            onClick={toggleTheme}
            aria-label={isDark ? t.common.themeToLight : t.common.themeToDark}
          >
            {isDark ? (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 3.2v1.6M12 19.2v1.6M3.2 12h1.6M19.2 12h1.6M5.8 5.8l1.1 1.1M17.1 17.1l1.1 1.1M18.2 5.8l-1.1 1.1M6.9 17.1l-1.1 1.1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20.6 14.4A8.6 8.6 0 1 1 9.6 3.4a7 7 0 0 0 11 11Z" />
              </svg>
            )}
          </button>
          <Link to="/contact" className="btn btn--primary btn--sm">{t.common.requestVisit}</Link>
          <button
            type="button"
            className="header__burger"
            aria-expanded={open}
            aria-label={t.common.menu}
            onClick={() => setOpen((o) => !o)}
          >
            <span /> <span /> <span />
          </button>
        </div>
      </div>
    </header>
  );
}
