export type Language = 'tr' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface ProjectExperience {
  id: string;
  client: string;
  period: LocalizedText;
  domain: LocalizedText;
  summary: LocalizedText;
  highlights: {
    tr: string[];
    en: string[];
  };
  tags: string[];
}

export interface CompanyExperience {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  badge: LocalizedText;
  projects: ProjectExperience[];
}

export interface SkillCategory {
  id: string;
  title: LocalizedText;
  iconName: 'server' | 'layout' | 'sparkles' | 'database' | 'shield';
  skills: string[];
}

export interface ArchitectureNode {
  id: string;
  layer: LocalizedText;
  title: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  techStack: string[];
  metrics: LocalizedText;
  column: 'left' | 'center' | 'right' | 'bottom';
}

export interface PersonalProject {
  id: string;
  name: string;
  url?: string;
  subtitle: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export interface TrainingItem {
  id: string;
  title: string;
  topics: string[];
  category: string;
}
