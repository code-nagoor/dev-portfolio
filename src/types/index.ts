import { Timestamp } from "firebase/firestore";

export type FirestoreTimestamp = Timestamp | Date | string;

export interface BaseDocument {
  id: string;
  createdAt?: FirestoreTimestamp;
  updatedAt?: FirestoreTimestamp;
}

export interface User extends BaseDocument {
  email: string;
  displayName?: string;
  role: "admin" | "user";
  photoURL?: string;
}

export interface Project extends BaseDocument {
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  demo?: string;
  images: string[];
  featured: boolean;
  category: string;
  tags: string[];
}

export type SkillCategory =
  | "frontend"
  | "backend"
  | "mobile"
  | "database"
  | "cloud"
  | "devops"
  | "tools";

export interface Skill extends BaseDocument {
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon?: string;
}

export interface Experience extends BaseDocument {
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  technologies: string[];
}

export interface Education extends BaseDocument {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Certificate extends BaseDocument {
  name: string;
  issuer: string;
  date: string;
  url?: string;
  image?: string;
}

export interface BlogPost extends BaseDocument {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  published: boolean;
}

export interface ContactMessage extends BaseDocument {
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
}

export interface HeroSettings {
  headline: string;
  subheadline: string;
  bio: string;
  profileImage: string;
  resumeUrl: string;
  ctaPrimary: string;
  ctaSecondary: string;
  socialLinks: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface AboutSettings {
  summary: string;
  achievements: string[];
  stats: Stat[];
}

export interface Stat {
  label: string;
  value: string;
}

export interface SiteSettings {
  hero: HeroSettings;
  about: AboutSettings;
  siteName: string;
  siteDescription: string;
  email: string;
  analytics?: {
    pageViews: number;
    projectViews: number;
    messages: number;
  };
}

export interface ProjectFilters {
  search: string;
  category: string;
  featured: boolean | null;
}

export const SKILL_CATEGORIES: { value: SkillCategory; label: string }[] = [
  { value: "frontend", label: "Frontend" },
  { value: "backend", label: "Backend" },
  { value: "mobile", label: "Mobile" },
  { value: "database", label: "Database" },
  { value: "cloud", label: "Cloud" },
  { value: "devops", label: "DevOps" },
  { value: "tools", label: "Tools" },
];

export const PROJECT_CATEGORIES = [
  "Web App",
  "Mobile App",
  "API",
  "Open Source",
  "SaaS",
  "Other",
] as const;
