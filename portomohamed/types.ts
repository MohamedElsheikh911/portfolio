
export interface Project {
  id: string;
  title: string;
  description: string;
  functionalDescription: string;
  role: string;
  timeline: string;
  keyFeatures: string[];
  techStack: string[];
  tags: string[];
  image: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'core' | 'backend' | 'design' | 'other';
}

export interface Certification {
  name: string;
  issuer: string;
  image: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
}
