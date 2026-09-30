export interface Project {
  id: string;
  name: string;
  domain: string;
  url: string;
  websiteType: 'SaaS' | 'E-commerce' | 'Agency' | 'Blog' | 'Portfolio' | 'Other';
  targetAudience: string;
  targetLocation: string;
  keywords: string[];
  competitors: string[];
  seoScore: number;
  aeoScore: number;
  status: 'ACTIVE' | 'ANALYZING' | 'COMPLETED' | 'NEEDS_ATTENTION' | 'FAILED';
  pagesCount: number;
  issuesCount: number;
  lastAuditDate: string;
  createdAt: string;
  brandColor?: string;
}

export interface ProjectStats {
  totalAudits: number;
  averageSeoScore: number;
  averageAeoScore: number;
  openIssuesCount: number;
  rankingKeywordsCount: number;
}
