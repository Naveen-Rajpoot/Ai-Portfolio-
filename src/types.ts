export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "AI/ML" | "Other";
  level: number; // 0-100
  percentage?: number;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: "all" | "ai" | "web" | "systems";
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: "achievement" | "education" | "experience";
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefit: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  image?: string;
  credentialUrl?: string;
}

export interface Achievement {
  title: string;
  description: string;
  badge: string;
  date: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
}
