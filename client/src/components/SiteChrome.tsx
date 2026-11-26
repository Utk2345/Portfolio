import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { useSiteTheme } from "@/hooks/useSiteTheme";

export const GITHUB_URL = "https://github.com/Utk2345";
export const LINKEDIN_URL = "https://www.linkedin.com/in/utkarsha-vishwasu-1a59162b8";
/** The PDF lives in client/public, so it is served from the site root. */
export const RESUME_URL = "/Utkarsha-Vishwasu-Resume.pdf";

/** On the home page, section links are plain hashes; elsewhere they point back to the home page. */
function sectionHref(hash: string, onHome: boolean) {
  return onHome ? hash : `/${hash}`;
}

export function SiteHeader({ onHome }: { onHome: boolean }) {
  const [darkMode, setDarkMode] = useSiteTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="wordmark" href={onHome ? "#top" : "/"} aria-label="Utkarsha Vishwasu, home">
        <span className="wordmark-mark">U<span>/</span></span>
        <span>Utkarsha Vishwasu</span>
      </a>
      <button type="button" className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`}>
        <a href={sectionHref("#work", onHome)} onClick={close}>Selected work</a>
        <a href={sectionHref("#about", onHome)} onClick={close}>About</a>
        <a href={sectionHref("#contact-form", onHome)} onClick={close}>Contact <ArrowUpRight size={14} /></a>
      </nav>
      <button type="button" className="theme-toggle" onClick={() => setDarkMode((isDark) => !isDark)} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>
        {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        <span>{darkMode ? "Light" : "Dark"}</span>
      </button>
      <div className="header-status"><span className="presence-dot" /> Open to good work</div>
    </header>
  );
}

export function SiteFooter({ onHome }: { onHome: boolean }) {
  return (
    <footer className="site-footer section-pad">
      <span>© {new Date().getFullYear()} Utkarsha Vishwasu</span>
      <span>Made with attention, not urgency.</span>
      <div className="footer-links">
        <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
        <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
        <a href={sectionHref("#contact-form", onHome)} aria-label="Contact form"><Mail size={16} /></a>
      </div>
    </footer>
  );
}
