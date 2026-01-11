export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  about: string;
  bio: string;
}

export interface SkillCategory {
  frontend: string[];
  backend: string[];
  dataAnalysis: string[];
  tools: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github: string;
  live: string;
  category: string;
  featured: boolean;
}

export interface ProjectCategory {
  id: string;
  name: string;
  count: number;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: any;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AnimationProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}