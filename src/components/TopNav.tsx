import { Command, Globe, Moon, Printer, Sun } from 'lucide-react';
import { Language, Theme } from '../types/cv';
import { PROFILE, UI_COPY } from '../data/cvData';

interface TopNavProps {
  lang: Language;
  theme: Theme;
  activeSection: string;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onPrint: () => void;
}

const NAV_ITEMS = [
  { id: 'overview', key: 'overview' as const },
  { id: 'architecture', key: 'architecture' as const },
  { id: 'skills', key: 'skills' as const },
  { id: 'experience', key: 'experience' as const },
  { id: 'projects', key: 'projects' as const },
];

export function TopNav({
  lang,
  theme,
  activeSection,
  onToggleLang,
  onToggleTheme,
  onOpenPalette,
  onPrint,
}: TopNavProps) {
  return (
    <header className="top-nav no-print">
      <div className="container top-nav-inner">
        <a href="#overview" className="brand-link" aria-label={PROFILE.displayName}>
          <span className="brand-monogram">{PROFILE.initials}</span>
          <span className="brand-text">
            <strong>{PROFILE.displayName}</strong>
            <span className="brand-sub">Senior Full Stack Engineer</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {UI_COPY.nav[item.key][lang]}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn command-trigger"
            onClick={onOpenPalette}
            title={UI_COPY.actions.commandPalette[lang]}
          >
            <Command size={15} />
            <span className="hide-sm">{UI_COPY.actions.commandPalette[lang]}</span>
            <kbd className="kbd hide-md">Ctrl K</kbd>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleLang}
            aria-label="Toggle language"
            title={lang === 'tr' ? 'Switch to English' : "Türkçe'ye geç"}
          >
            <Globe size={15} />
            <span className="mono-label">{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="primary-btn"
            onClick={onPrint}
            title={UI_COPY.actions.printPdf[lang]}
          >
            <Printer size={15} />
            <span className="hide-sm">{UI_COPY.actions.printPdf[lang]}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
