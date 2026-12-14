import { Database, Layout, Search, Server, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { SKILL_CATEGORIES, UI_COPY } from '../data/cvData';
import { Language, SkillCategory } from '../types/cv';

interface SkillsMatrixProps {
  lang: Language;
  activeFilter: string | null;
  onSelectSkill: (skill: string | null) => void;
}

const CATEGORY_ICONS: Record<SkillCategory['iconName'], typeof Server> = {
  server: Server,
  layout: Layout,
  sparkles: Sparkles,
  database: Database,
  shield: ShieldCheck,
};

export function SkillsMatrix({ lang, activeFilter, onSelectSkill }: SkillsMatrixProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const normalizedQuery = searchTerm.trim().toLowerCase();

  return (
    <section id="skills" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow mono-label">
              {lang === 'tr' ? 'YETKİNLİK & ARAÇ EKOSİSTEMİ' : 'COMPETENCY & TOOLING ECOSYSTEM'}
            </span>
            <h2 className="section-title">{UI_COPY.sections.skillsTitle[lang]}</h2>
            <p className="section-subtitle">{UI_COPY.sections.skillsSubtitle[lang]}</p>
          </div>

          <div className="skills-controls no-print">
            <div className="search-input-wrap">
              <Search size={15} className="muted-icon" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={lang === 'tr' ? 'Teknoloji ara (ör. gRPC, MCP)...' : 'Search skill (e.g. gRPC, MCP)...'}
                aria-label="Search skills"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="clear-input-btn"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {activeFilter && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onSelectSkill(null)}
              >
                <X size={14} />
                <span>
                  {UI_COPY.actions.clearFilter[lang]}: <strong>{activeFilter}</strong>
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const filteredSkills = normalizedQuery
              ? category.skills.filter((s) => s.toLowerCase().includes(normalizedQuery))
              : category.skills;

            if (normalizedQuery && filteredSkills.length === 0) {
              return null;
            }

            return (
              <article key={category.id} className="skill-card">
                <div className="skill-card-header">
                  <span className="skill-card-icon">
                    <Icon size={17} />
                  </span>
                  <h3 className="skill-card-title">{category.title[lang]}</h3>
                  <span className="skill-card-count mono-label">{filteredSkills.length}</span>
                </div>
                <div className="skill-pill-list">
                  {filteredSkills.map((skill) => {
                    const isSelected = activeFilter?.toLowerCase() === skill.toLowerCase();
                    return (
                      <button
                        key={skill}
                        type="button"
                        className={`skill-pill is-clickable ${isSelected ? 'is-active' : ''}`}
                        onClick={() => onSelectSkill(isSelected ? null : skill)}
                      >
                        {skill}
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
