import { Check, Copy, ExternalLink, Github, Linkedin, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { useState } from 'react';
import { PROFILE, UI_COPY } from '../data/cvData';
import { Language } from '../types/cv';

interface HeroSectionProps {
  lang: Language;
  onJumpToArchitecture: () => void;
  onJumpToExperience: () => void;
}

export function HeroSection({
  lang,
  onJumpToArchitecture,
  onJumpToExperience,
}: HeroSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="overview" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <div className="status-pill">
              <span className="status-dot" />
              <span>{UI_COPY.actions.availableRemote[lang]}</span>
              <span className="status-sep">•</span>
              <span className="mono-label">OBSS @ Garanti Teknoloji</span>
            </div>

            <h1 className="hero-name">{PROFILE.displayName}</h1>
            <p className="hero-role">{PROFILE.title[lang]}</p>
            <p className="hero-stack mono-label">{PROFILE.headlineStack}</p>

            <p className="hero-summary">{PROFILE.summary[lang]}</p>

            <div className="hero-contact-bar">
              <span className="contact-chip">
                <MapPin size={15} />
                <span>{PROFILE.location[lang]}</span>
              </span>

              <button
                type="button"
                className="contact-chip is-interactive"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                title={UI_COPY.actions.copyEmail[lang]}
              >
                <Mail size={15} />
                <span>{PROFILE.email}</span>
                {copiedField === 'email' ? (
                  <Check size={14} className="accent-icon" />
                ) : (
                  <Copy size={13} className="muted-icon" />
                )}
              </button>

              <button
                type="button"
                className="contact-chip is-interactive"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                title={UI_COPY.actions.copyPhone[lang]}
              >
                <Phone size={15} />
                <span>{PROFILE.phone}</span>
                {copiedField === 'phone' ? (
                  <Check size={14} className="accent-icon" />
                ) : (
                  <Copy size={13} className="muted-icon" />
                )}
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-chip is-interactive"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ExternalLink size={12} className="muted-icon" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-chip is-interactive"
              >
                <Github size={15} />
                <span>github.com/mustafagokkurt</span>
                <ExternalLink size={12} className="muted-icon" />
              </a>
            </div>

            <div className="hero-cta-row no-print">
              <button type="button" className="primary-btn lg" onClick={onJumpToArchitecture}>
                <Terminal size={16} />
                <span>
                  {lang === 'tr' ? 'Mimariyi İncele (COBOL → Java 21)' : 'Explore Architecture (COBOL → Java 21)'}
                </span>
              </button>
              <button type="button" className="secondary-btn lg" onClick={onJumpToExperience}>
                <span>{lang === 'tr' ? '12+ Yıllık Deneyim' : '12+ Years Experience'}</span>
              </button>
            </div>
          </div>

          <aside className="hero-metrics-panel" aria-label="Career Highlights">
            {PROFILE.metrics.map((metric) => (
              <div key={metric.value} className="metric-card">
                <div className="metric-value">{metric.value}</div>
                <div className="metric-label">{metric.label[lang]}</div>
                <div className="metric-detail">{metric.detail[lang]}</div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
