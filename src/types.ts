export interface Personal {
  fullName: string;
  shortName: string;
  title: string;
  subTitle: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
}

export interface Education {
  institution: string;
  location: string;
  period: string;
  degree: string;
  major: string;
  minor: string;
  gpa: string;
  interests: string[];
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  tags: string[];
  bullets: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  bullets: string[];
  link?: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface Skills {
  programming: string[];
  languages: Language[];
  interests: string[];
}

export interface PortfolioData {
  personal: Personal;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skills;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  replied?: boolean;
}
