export interface SocialLinks {
  email?: string;
  github?: string;
  linkedin?: string;
  blog?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  period: string;
  role: string;
  techStack: string[];
  imageUrl?: string;
  link?: string;
}

export interface Experience {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
  bullets?: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  avatarUrl: string;
  bio: string;
  aboutMe: string;
  socials: SocialLinks;
  stats: {
    projectsCount: number;
    experienceYears: number;
    coffeeCups: number;
    contributions: number;
  };
  skills: string[]; // flat list for simplicity in AI context
  skillGroups: SkillGroup[]; // categorized list for clean visual presentation
  projects: Project[];
  experience: Experience[];
  faqs: { question: string; answer: string }[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
