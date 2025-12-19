
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  github?: string;
  isCapstone?: boolean;
  hoverColor?: string;
}

export interface Experience {
  id:string;
  role: string;
  company: string;
  period: string;
  description: string | string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description?: string | string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum SectionId {
  HERO = 'hero',
  ABOUT = 'about',
  PROJECTS = 'projects',
  CONTACT = 'contact'
}