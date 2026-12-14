import { Copy, Globe, Moon, Printer, Search, Sun, Terminal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { PROFILE, QUICK_FILTER_TAGS } from '../data/cvData';
import { Language, Theme } from '../types/cv';

interface CommandPaletteProps {
  isOpen: boolean;
  lang: Language;
  theme: Theme;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onFilterSkill: (skill: string | null) => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onPrint: () => void;
}

interface PaletteCommand {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
  icon: typeof Terminal;
}

export function CommandPalette({
  isOpen,
  lang,
  theme,
  onClose,
  onNavigate,
  onFilterSkill,
  onToggleLang,
  onToggleTheme,
  onPrint,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const commands = useMemo<PaletteCommand[]>(() => {
    const navGroup = lang === 'tr' ? 'Bölüme Git' : 'Jump to Section';
    const filterGroup = lang === 'tr' ? 'Deneyimi Filtrele' : 'Filter Experience';
    const actionGroup = lang === 'tr' ? 'Eylemler' : 'Actions';

    return [
      {
        id: 'nav-overview',
        group: navGroup,
        label: lang === 'tr' ? 'Özet & İletişim' : 'Overview & Contact',
        hint: '#overview',
        icon: Terminal,
        action: () => onNavigate('overview'),
      },
      {
        id: 'nav-arch',
        group: navGroup,
        label: lang === 'tr' ? 'Mimari (COBOL → Java 21 / gRPC)' : 'Architecture (COBOL → Java 21 / gRPC)',
        hint: '#architecture',
        icon: Terminal,
        action: () => onNavigate('architecture'),
      },
      {
        id: 'nav-skills',
        group: navGroup,
        label: lang === 'tr' ? 'Teknik Yetkinlik Matrisi' : 'Technical Skill Matrix',
        hint: '#skills',
        icon: Terminal,
        action: () => onNavigate('skills'),
      },
      {
        id: 'nav-exp',
        group: navGroup,
        label: lang === 'tr' ? 'Kariyer Zaman Çizelgesi' : 'Career Timeline',
        hint: '#experience',
        icon: Terminal,
        action: () => onNavigate('experience'),
      },
      {
        id: 'nav-proj',
        group: navGroup,
        label: lang === 'tr' ? 'Projeler, Eğitim & Dil' : 'Projects, Trainings & Education',
        hint: '#projects',
        icon: Terminal,
        action: () => onNavigate('projects'),
      },
      ...QUICK_FILTER_TAGS.map((tag) => ({
        id: `filter-${tag}`,
        group: filterGroup,
        label: lang === 'tr' ? `${tag} projelerini filtrele` : `Filter projects by ${tag}`,
        hint: tag,
        icon: Search,
        action: () => {
          onFilterSkill(tag);
          onNavigate('experience');
        },
      })),
      {
        id: 'action-lang',
        group: actionGroup,
        label: lang === 'tr' ? 'Switch Language to English' : 'Dili Türkçe Yap',
        hint: lang === 'tr' ? 'EN' : 'TR',
        icon: Globe,
        action: onToggleLang,
      },
      {
        id: 'action-theme',
        group: actionGroup,
        label:
          theme === 'dark'
            ? lang === 'tr'
              ? 'Açık Temaya Geç'
              : 'Switch to Light Theme'
            : lang === 'tr'
              ? 'Koyu Temaya Geç'
              : 'Switch to Dark Theme',
        hint: theme === 'dark' ? 'Light' : 'Dark',
        icon: theme === 'dark' ? Sun : Moon,
        action: onToggleTheme,
      },
      {
        id: 'action-copy-email',
        group: actionGroup,
        label: lang === 'tr' ? `E-postayı Kopyala (${PROFILE.email})` : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        },
      },
      {
        id: 'action-print',
        group: actionGroup,
        label: lang === 'tr' ? 'CV Yazdır / PDF Olarak Kaydet' : 'Print CV / Save as PDF',
        hint: 'PDF',
        icon: Printer,
        action: onPrint,
      },
    ];
  }, [lang, theme, onNavigate, onFilterSkill, onToggleLang, onToggleTheme, onPrint]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  if (!isOpen) return null;

  return (
    <div className="palette-backdrop no-print" onClick={onClose} role="dialog" aria-modal="true">
      <div className="palette-modal" onClick={(e) => e.stopPropagation()}>
        <div className="palette-header">
          <Search size={16} className="muted-icon" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'tr'
                ? 'Bölüm, teknoloji filtresi veya komut ara...'
                : 'Type a section, skill filter, or command...'
            }
          />
          <button type="button" className="clear-input-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="palette-list">
          {filtered.length === 0 ? (
            <div className="palette-empty">
              {lang === 'tr' ? 'Sonuç bulunamadı.' : 'No matching commands.'}
            </div>
          ) : (
            filtered.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  className="palette-item"
                  onClick={() => {
                    cmd.action();
                    onClose();
                  }}
                >
                  <span className="palette-item-left">
                    <Icon size={15} className="accent-icon" />
                    <span className="palette-group mono-label">{cmd.group}</span>
                    <span>{cmd.label}</span>
                  </span>
                  <kbd className="kbd">{cmd.hint}</kbd>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
