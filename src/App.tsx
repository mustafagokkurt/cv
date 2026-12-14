import { ArrowDown, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArchitectureSpotlight } from './components/ArchitectureSpotlight';
import { CommandPalette } from './components/CommandPalette';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { HeroSection } from './components/HeroSection';
import { ProjectsAndEducation } from './components/ProjectsAndEducation';
import { SkillsMatrix } from './components/SkillsMatrix';
import { TopNav } from './components/TopNav';
import { EXPERIENCES, matchesSkillFilter } from './data/cvData';
import { Language, Theme } from './types/cv';

const STORAGE_LANG_KEY = 'mg_cv_lang';
const STORAGE_THEME_KEY = 'mg_cv_theme';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'en' ? 'en' : 'tr';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sections = ['overview', 'architecture', 'skills', 'experience', 'projects'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectTechFromArchitecture = useCallback(
    (tech: string) => {
      setActiveFilter(tech);
      scrollToSection('experience');
    },
    [scrollToSection]
  );

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const filteredProjectCount = useMemo(() => {
    if (!activeFilter) return 0;
    return EXPERIENCES.flatMap((c) => c.projects).filter((p) =>
      matchesSkillFilter(p.tags, activeFilter)
    ).length;
  }, [activeFilter]);

  return (
    <div className="app-shell">
      <div className="bg-grid no-print" aria-hidden="true" />
      <TopNav
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        onToggleLang={() => setLang((prev) => (prev === 'tr' ? 'en' : 'tr'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenPalette={() => setIsPaletteOpen(true)}
        onPrint={handlePrint}
      />

      <main>
        <HeroSection
          lang={lang}
          onJumpToArchitecture={() => scrollToSection('architecture')}
          onJumpToExperience={() => scrollToSection('experience')}
        />
        <ArchitectureSpotlight
          lang={lang}
          onSelectTechFilter={handleSelectTechFromArchitecture}
        />
        <SkillsMatrix
          lang={lang}
          activeFilter={activeFilter}
          onSelectSkill={setActiveFilter}
        />
        <ExperienceTimeline
          lang={lang}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
        />
        <ProjectsAndEducation lang={lang} />
      </main>

      {activeFilter && (
        <div className="floating-filter-toast no-print" role="status">
          <span className="mono-label">
            {activeFilter} ({filteredProjectCount})
          </span>
          <button
            type="button"
            className="toast-jump-btn"
            onClick={() => scrollToSection('experience')}
          >
            <span>{lang === 'tr' ? 'Projeleri Gör' : 'View Projects'}</span>
            <ArrowDown size={14} />
          </button>
          <button
            type="button"
            className="clear-input-btn"
            onClick={() => setActiveFilter(null)}
            aria-label="Clear active filter"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <CommandPalette
        isOpen={isPaletteOpen}
        lang={lang}
        theme={theme}
        onClose={() => setIsPaletteOpen(false)}
        onNavigate={scrollToSection}
        onFilterSkill={setActiveFilter}
        onToggleLang={() => setLang((prev) => (prev === 'tr' ? 'en' : 'tr'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onPrint={handlePrint}
      />
    </div>
  );
}

export default App;
