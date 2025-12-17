
export interface Project {
  id: string;
  title: string;
  category: 'Modeling' | 'Animation' | 'Architecture' | 'Character';
  description: string;
  imageUrl: string;
  tools: string[];
  year: string;
  hidden?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  priceRange: string;
  features: string[];
  hidden?: boolean;
}

export interface RoadmapItem {
  id: string;
  phase: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  date: string;
  details: string;
  hidden?: boolean;
}

export interface Review {
  id: string;
  clientName: string;
  company: string;
  rating: number;
  text: string;
  date: string;
  hidden?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface StatData {
  name: string;
  value: number;
  fullMark: number;
}

export interface HeroText {
  title: string;
  subtitle: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  imageUrl?: string;
  hidden?: boolean;
}
