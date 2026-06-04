export type NavItem = {
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'design';
};

export type Project = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
  repo: string;
  featured: boolean;
  color: string;
};

export type Experience = {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string[];
  tech: string[];
};

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};
