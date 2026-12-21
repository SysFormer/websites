import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContent } from "../../hooks/useContent";
import { ThemeToggle } from "../shared/ThemeToggle";
import { LanguageSwitch } from "../shared/LanguageSwitch";
import { asset } from "../../constants/links";
import type { ServiceKey } from "../../i18n/types";
import styles from "./layout.module.css";

/** Order of the service pages in the menu and the footer */
const SERVICE_ORDER: ServiceKey[] = ["IMPLEMENTATIONS", "PLATFORM", "TRAINING"];

const Brand: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <Link to="/" className={styles.brand} onClick={onClick}>
    <img src={asset("image/logo.png")} alt="" width={32} height={32} className={styles.brandMark} />
    <span className={styles.brandText}>SysFormers</span>
  </Link>
);

export const Navbar: React.FC = () => {
  const { content } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // The services dropdown closes on a click outside it and on Escape
  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };
  const isActive = (path: string) => location.pathname.startsWith(`/${path}`);

  /** Scrolls to a section on this page, or on `fallbackPath` if it isn't rendered here. */
  const goToSection = (sectionId: string, fallbackPath = "/") => {
    closeMenu();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(fallbackPath, { state: { scrollTo: sectionId } });
    }
  };

  const { NAV } = content;

  return (
    <header className={`${styles.navbar} ${scrolled || menuOpen ? styles.scrolled : ""}`}>
      <div className={`container ${styles.navContent}`}>
        <Brand onClick={closeMenu} />

        <nav className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`} aria-label="Main">
          <Link
            to="/"
            className={location.pathname === "/" ? styles.active : ""}
            onClick={() => {
              closeMenu();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            {NAV.HOME}
          </Link>
          <div ref={servicesRef} className={`${styles.services} ${servicesOpen ? styles.servicesOpen : ""}`}>
            <button
              type="button"
              className={`${styles.servicesToggle} ${SERVICE_ORDER.some((key) => isActive(NAV.URLS[key])) ? styles.active : ""}`}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              {NAV.SERVICES}
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <div id="services-menu" className={styles.servicesMenu}>
              {SERVICE_ORDER.map((key) => (
                <Link
                  key={key}
                  to={`/${NAV.URLS[key]}`}
                  className={isActive(NAV.URLS[key]) ? styles.active : ""}
                  onClick={closeMenu}
                >
                  {NAV[key]}
                </Link>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => goToSection("case-studies")}>
            {NAV.CASE_STUDIES}
          </button>
          <button type="button" onClick={() => goToSection("team", `/${NAV.URLS.IMPLEMENTATIONS}`)}>
            {NAV.TEAM}
          </button>
          <button
            type="button"
            className={`btn btn--primary ${styles.mobileCta}`}
            onClick={() => goToSection("kontakt")}
          >
            {NAV.CONTACT}
          </button>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitch />
          <ThemeToggle />
          <button type="button" className={`btn btn--primary ${styles.cta}`} onClick={() => goToSection("kontakt")}>
            {NAV.CONTACT}
          </button>
          <button
            type="button"
            className={`${styles.mobileToggle} ${menuOpen ? styles.mobileToggleOpen : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
};

export const Footer: React.FC = () => {
  const { content } = useContent();
  const { FOOTER, CONTACT, NAV } = content;
  const hasLegal = FOOTER.PRIVACY_POLICY && FOOTER.PRIVACY_URL && FOOTER.TERMS && FOOTER.TERMS_URL;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Brand />
            <p className={styles.footerAddress}>{CONTACT.address}</p>
          </div>

          <nav className={styles.footerCol} aria-label="Footer">
            <p className={styles.footerHeading}>{FOOTER.SERVICES}</p>
            {SERVICE_ORDER.map((key) => (
              <Link key={key} to={`/${NAV.URLS[key]}`}>
                {NAV[key]}
              </Link>
            ))}
            <Link to="/" state={{ scrollTo: "case-studies" }}>{NAV.CASE_STUDIES}</Link>
          </nav>

          <div className={styles.footerCol}>
            <a href={CONTACT.emailLink}>{CONTACT.email}</a>
            <a href={CONTACT.phoneLink}>{CONTACT.phone}</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>
        </div>

        <p className={styles.footerCompany}>{FOOTER.COMPANY}</p>

        <div className={styles.footerBottom}>
          <p>
            © {new Date().getFullYear()} SysFormers. {FOOTER.COPYRIGHT}
          </p>
          {hasLegal && (
            <div className={styles.footerLegal}>
              <Link to={FOOTER.PRIVACY_URL!}>{FOOTER.PRIVACY_POLICY}</Link>
              <Link to={FOOTER.TERMS_URL!}>{FOOTER.TERMS}</Link>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};
