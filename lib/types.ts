export interface Tab {
  id: string;
  label: string;
}

export interface Experience {
  title: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Education {
  degree: string;
  major?: string;
  university: string;
  period: string;
}

export interface Project {
  title: string;
  githubUrl: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  readTime: string;
  category: string;
}

export interface BlogPostContent extends BlogPost {
  content: JSX.Element;
}
