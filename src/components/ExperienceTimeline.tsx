import { Building2, ChevronDown, ChevronUp, Filter, MapPin, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EXPERIENCES, QUICK_FILTER_TAGS, UI_COPY, matchesSkillFilter } from '../data/cvData';
import { Language } from '../types/cv';

interface ExperienceTimelineProps {
  lang: Language;
  activeFilter: string | null;
  onSelectFilter: (tag: string | null) => void;
}

export function ExperienceTimeline({
  lang,
  activeFilter,
  onSelectFilter,
}: ExperienceTimelineProps) {
  const allProjectIds = useMemo(
    () => EXPERIENCES.flatMap((company) => company.projects.map((p) => p.id)),
    []
  );

  const [expandedIds, setExpandedIds] = useState<string[]>(allProjectIds);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => setExpandedIds(allProjectIds);
  const collapseAll = () => setExpandedIds([]);

  const filteredCompanies = useMemo(() => {
    return EXPERIENCES.map((company) => {
      const matchingProjects = company.projects.filter((project) =>
        matchesSkillFilter(project.tags, activeFilter)
      );
      return { ...company, projects: matchingProjects };
    }).filter((company) => company.projects.length > 0);
  }, [activeFilter]);

  const matchingCount = filteredCompanies.reduce((acc, c) => acc + c.projects.length, 0);

  return (
    <section id="experience" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow mono-label">
              {lang === 'tr' ? 'İŞ DENEYİMİ (2013 – GÜNÜMÜZ)' : 'WORK EXPERIENCE (2013 – PRESENT)'}
            </span>
            <h2 className="section-title">{UI_COPY.sections.experienceTitle[lang]}</h2>
            <p className="section-subtitle">{UI_COPY.sections.experienceSubtitle[lang]}</p>
          </div>

          <div className="timeline-bulk-actions no-print">
            <button type="button" className="secondary-btn" onClick={expandAll}>
              {UI_COPY.actions.expandAll[lang]}
            </button>
            <button type="button" className="secondary-btn" onClick={collapseAll}>
              {UI_COPY.actions.collapseAll[lang]}
            </button>
          </div>
        </div>

        <div className="filter-toolbar no-print">
          <div className="filter-label mono-label">
            <Filter size={14} />
            <span>{lang === 'tr' ? 'Hızlı Filtre:' : 'Quick Filter:'}</span>
          </div>
          <div className="filter-pills">
            <button
              type="button"
              className={`filter-pill ${activeFilter === null ? 'is-active' : ''}`}
              onClick={() => onSelectFilter(null)}
            >
              {UI_COPY.actions.allFilter[lang]}
            </button>
            {QUICK_FILTER_TAGS.map((tag) => {
              const isSelected = activeFilter?.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  className={`filter-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => onSelectFilter(isSelected ? null : tag)}
                >
                  {tag}
                </button>
              );
            })}
            {activeFilter && !QUICK_FILTER_TAGS.some((t) => t.toLowerCase() === activeFilter.toLowerCase()) && (
              <button
                type="button"
                className="filter-pill is-active"
                onClick={() => onSelectFilter(null)}
              >
                <span>{activeFilter}</span>
                <X size={13} />
              </button>
            )}
          </div>
          <div className="filter-count mono-label">
            {matchingCount} {lang === 'tr' ? 'proje' : matchingCount === 1 ? 'project' : 'projects'}
          </div>
        </div>

        <div className="timeline-list">
          {filteredCompanies.length === 0 ? (
            <div className="empty-state">
              <p>
                {lang === 'tr'
                  ? `"${activeFilter}" filtresi ile eşleşen proje bulunamadı.`
                  : `No projects matched the filter "${activeFilter}".`}
              </p>
              <button type="button" className="primary-btn" onClick={() => onSelectFilter(null)}>
                {UI_COPY.actions.clearFilter[lang]}
              </button>
            </div>
          ) : (
            filteredCompanies.map((company) => (
              <article key={company.id} className="company-block">
                <div className="timeline-marker" aria-hidden="true" />
                <div className="company-header">
                  <div className="company-title-group">
                    <div className="company-name-row">
                      <Building2 size={18} className="accent-icon" />
                      <h3 className="company-name">{company.company}</h3>
                      <span className="company-badge">{company.badge[lang]}</span>
                    </div>
                    <div className="company-role">{company.role[lang]}</div>
                  </div>
                  <div className="company-meta">
                    <span className="mono-label">{company.period[lang]}</span>
                    <span className="company-location">
                      <MapPin size={13} />
                      <span>{company.location[lang]}</span>
                    </span>
                  </div>
                </div>

                <div className="project-stack">
                  {company.projects.map((project) => {
                    const isExpanded = expandedIds.includes(project.id);
                    return (
                      <div
                        key={project.id}
                        className={`project-card ${isExpanded ? 'is-expanded' : ''}`}
                      >
                        <button
                          type="button"
                          className="project-card-toggle"
                          onClick={() => toggleProject(project.id)}
                          aria-expanded={isExpanded}
                        >
                          <div className="project-header-left">
                            <div className="project-client">{project.client}</div>
                            <div className="project-domain">{project.domain[lang]}</div>
                          </div>
                          <div className="project-header-right">
                            <span className="project-period mono-label">{project.period[lang]}</span>
                            <span className="chevron-box no-print">
                              {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </span>
                          </div>
                        </button>

                        <div className={`project-body ${isExpanded ? 'is-open' : 'is-collapsed'}`}>
                          <p className="project-summary">{project.summary[lang]}</p>
                          <ul className="project-highlights">
                            {project.highlights[lang].map((bullet, idx) => (
                              <li key={idx}>{bullet}</li>
                            ))}
                          </ul>
                          <div className="project-tags">
                            {project.tags.map((tag) => {
                              const isHighlighted =
                                activeFilter !== null &&
                                matchesSkillFilter([tag], activeFilter);
                              return (
                                <button
                                  key={tag}
                                  type="button"
                                  className={`tag-chip ${isHighlighted ? 'is-highlighted' : ''}`}
                                  onClick={() =>
                                    onSelectFilter(
                                      activeFilter?.toLowerCase() === tag.toLowerCase()
                                        ? null
                                        : tag
                                    )
                                  }
                                >
                                  {tag}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
