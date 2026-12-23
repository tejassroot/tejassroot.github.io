export interface AchievementItem {
  id: string;
  title: string;
  highlight: string;
  subtitle: string;
  badge: string;
  featured?: boolean;
  counterTarget?: number;
  counterSuffix?: string;
  iconName: 'ShieldCheck' | 'FileWarning' | 'Trophy' | 'Award';
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  summary: string;
  iconName: 'Globe' | 'Code2' | 'Cloud' | 'Radar';
  items: string[];
}

export interface ToolItem {
  name: string;
  category: string;
  purpose: string;
  iconName: 'Bug' | 'Terminal' | 'Radar' | 'Zap' | 'Database' | 'Cpu' | 'Shield';
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  recognition?: string;
  responsibilities: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  status: string;
  details: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  affectedTechnology: string;
  category: string;
  status: string;
  technicalOverview: string;
  impact: string;
  remediation: string;
  referenceUrl?: string;
  referenceLabel?: string;
  isPlaceholder?: boolean;
}
