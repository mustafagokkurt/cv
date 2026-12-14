import { Award, BookOpen, ExternalLink, FolderGit2, GraduationCap, Languages } from 'lucide-react';
import { EDUCATION, PERSONAL_PROJECTS, PROFILE, TRAININGS, UI_COPY } from '../data/cvData';
import { Language } from '../types/cv';

interface ProjectsAndEducationProps {
  lang: Language;
}

export function ProjectsAndEducation({ lang }: ProjectsAndEducationProps) {
  return (
    <section id="projects" className="section-block">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow mono-label">
              {lang === 'tr' ? 'PROJELER, EĞİTİM & SÜREKLİ GELİŞİM' : 'PROJECTS, EDUCATION & GROWTH'}
            </span>
            <h2 className="section-title">{UI_COPY.sections.projectsTitle[lang]}</h2>
          </div>
        </div>

        <div className="bottom-bento-grid">
          <div className="bento-col">
            {PERSONAL_PROJECTS.map((proj) => (
              <article key={proj.id} className="feature-card is-accent">
                <div className="feature-card-head">
                  <span className="skill-card-icon">
                    <FolderGit2 size={18} />
                  </span>
                  <span className="mono-label">
                    {lang === 'tr' ? 'SEÇİLMİŞ KİŞİSEL PROJE' : 'SELECTED PERSONAL PROJECT'}
                  </span>
                </div>
                <div className="feature-title-row">
                  <h3 className="feature-title">{proj.name}</h3>
                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="external-link-pill"
                    >
                      <span>mustafagokkurt.com</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
                <p className="feature-subtitle">{proj.subtitle[lang]}</p>
                <p className="feature-desc">{proj.description[lang]}</p>
                <div className="project-tags">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}

            <article className="feature-card">
              <div className="feature-card-head">
                <span className="skill-card-icon">
                  <GraduationCap size={18} />
                </span>
                <span className="mono-label">
                  {lang === 'tr' ? 'AKADEMİK EĞİTİM & DİL' : 'ACADEMIC EDUCATION & LANGUAGE'}
                </span>
              </div>

              <h3 className="feature-title">{EDUCATION.university}</h3>
              <p className="feature-subtitle">{EDUCATION.degree[lang]}</p>
              <p className="mono-label edu-period">{EDUCATION.period}</p>

              <div className="language-box">
                <div className="language-row">
                  <Languages size={16} className="accent-icon" />
                  <strong>{EDUCATION.language.title[lang]}</strong>
                </div>
                <p className="language-level">{EDUCATION.language.level[lang]}</p>
              </div>
            </article>
          </div>

          <article className="feature-card trainings-card">
            <div className="feature-card-head">
              <span className="skill-card-icon">
                <BookOpen size={18} />
              </span>
              <span className="mono-label">
                {lang === 'tr' ? 'İLERİ DÜZEY TEKNİK EĞİTİMLER' : 'ADVANCED TECHNICAL TRAININGS'}
              </span>
            </div>

            <div className="trainings-grid">
              {TRAININGS.map((training) => (
                <div key={training.id} className="training-item">
                  <div className="training-cat mono-label">
                    <Award size={13} />
                    <span>{training.category}</span>
                  </div>
                  <h4 className="training-title">{training.title}</h4>
                  <div className="training-topics">
                    {training.topics.map((topic) => (
                      <span key={topic} className="tag-chip">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <footer className="site-footer">
          <div className="footer-left">
            <strong>{PROFILE.displayName}</strong>
            <span className="footer-sep">•</span>
            <span>{PROFILE.title[lang]}</span>
          </div>
          <div className="footer-links">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <span className="footer-sep">•</span>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <span className="footer-sep">•</span>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
