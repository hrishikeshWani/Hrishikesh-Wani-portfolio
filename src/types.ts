export interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  date: string;
  description: string;
  status: 'completed' | 'upcoming' | 'coming_soon';
}
