export interface Project {
  id: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  myRole: string;
  architecture: string;
  challenges: string;
  results: string;
  technologies: string[];
  keyFeatures: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  category: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  date: string;
  description: string;
  technologies: string[];
  contributions: string[];
}

export interface Skill {
  name: string;
  icon?: string;
  category?: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  content: string;
  avatar?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}
