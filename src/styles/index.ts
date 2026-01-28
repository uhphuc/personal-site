export interface MenuItem {
  id: string;
  label: string;
}

export interface SectionProps {
  id: string;
}

export interface Experience {
  id: number;
  company: string;
  position: string;
  period: string;
  description: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface Skill {
  id: number;
  name: string;
  level: number;
  category: string;
}