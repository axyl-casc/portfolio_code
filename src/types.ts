export type CardItem = {
  title: string;
  description: string;
  href: string;
  tags?: string[];
};

export type BreadcrumbItem = {
  label: string;
  href: string;
  current?: boolean;
};

export type ProjectVerification = {
  summary: string;
  metrics?: { value: string; label: string }[];
  steps?: { title: string; description: string }[];
  highlights?: string[];
};

export type ProjectCaseStudy = {
  overview: string;
  problem: string;
  solution: string;
  architectureDiagram?: string;
  architectureDescription?: string;
  verification?: ProjectVerification;
  keyDecisions?: { title: string; description: string }[];
  challenges?: { title: string; description: string }[];
  results?: string[];
  limitations?: string[];
};

export type Project = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription?: string | string[];
  description?: string;
  highlights?: string[];
  highlight?: string;
  decision?: { title: string; description: string };
  demoNote?: string;
  demoClip?: { src: string; caption: string };
  projectUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  downloadUrl?: string;
  videoUrl?: string;
  pdfUrl?: string;
  thumbnail?: string;
  gallery?: { src: string; caption?: string }[];
  storeRankings?: {
    rank: string;
    label: string;
    region: string;
    src: string;
    caption?: string;
  }[];
  traction?: {
    asOf: string;
    items: { value: string; label: string }[];
  };
  caseStudy?: ProjectCaseStudy;
  section: 'featured' | 'other';
  tags: string[];
};


export type Hobby = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string | string[];
  description?: string;
  highlights?: string[];
  hobbyUrl: string;
  section: 'featured' | 'other';
  tags: string[];
};
