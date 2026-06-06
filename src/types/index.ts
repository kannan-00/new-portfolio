export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  year: string;
  link?: string;
  featured?: boolean;
  image?: string;
  images?: string[];
}

export interface Skill {
  name: string;
  level: number;
  category: "frontend" | "backend" | "tools";
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
