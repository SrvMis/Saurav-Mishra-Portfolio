export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  url?: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  publishedAt: string;
  tags: string[];
}

export interface DocumentType {
  id: string;
  title: string;
  url: string;
  uploadedAt: string;
}

export interface Feedback {
  id: string;
  name: string;
  comment: string;
  rating: number;
  submittedAt: string;
}
