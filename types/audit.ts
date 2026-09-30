export type AuditStatus = 'QUEUED' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'NEEDS_REVIEW';

export type IssueSeverity = 'CRITICAL' | 'WARNING' | 'INFO' | 'PASSED';

export interface SEOIssue {
  id: string;
  category: 'Technical' | 'On-Page' | 'Content' | 'Performance' | 'Structured Data';
  severity: IssueSeverity;
  title: string;
  description: string;
  affectedUrl: string;
  recommendation: string;
  ruleCode: string;
}

export interface AEOAnalysisItem {
  id: string;
  question: string;
  category: 'Commercial' | 'Informational' | 'Transactional' | 'Navigational';
  status: 'ANSWERED' | 'MISSING' | 'POOR_COVERAGE';
  engineVisibility: {
    chatgpt: boolean;
    perplexity: boolean;
    claude: boolean;
    gemini: boolean;
  };
  summary: string;
  suggestedAnswer?: string;
}

export interface Recommendation {
  id: string;
  title: string;
  category: 'SEO' | 'AEO' | 'Content' | 'Technical';
  potentialImpact: 'High' | 'Medium' | 'Low';
  estimatedVisibility: string;
  confidence: number;
  currentSnippet: string;
  suggestedSnippet: string;
  rationale: string;
}

export interface AuditPage {
  id: string;
  url: string;
  path: string;
  statusCode: number;
  seoScore: number;
  aeoScore: number;
  title: string;
  metaDescription: string;
  wordCount: number;
  issuesCount: {
    critical: number;
    warning: number;
    info: number;
  };
  loadTimeMs: number;
}

export interface TechnicalOverview {
  metadataStatus: 'Passed' | 'Warnings' | 'Critical';
  headingsStructure: 'Valid' | 'Missing H1' | 'Inconsistent';
  canonicalTags: 'Correct' | 'Missing' | 'Mismatch';
  structuredDataTypes: string[];
  internalLinksCount: number;
  externalLinksCount: number;
  brokenLinksCount: number;
  mobileFriendly: boolean;
  httpsSecure: boolean;
}

export interface Audit {
  id: string;
  projectId: string;
  projectName: string;
  domain: string;
  userEmail: string;
  userName: string;
  status: AuditStatus;
  seoScore: number;
  aeoScore: number;
  pagesCount: number;
  criticalIssuesCount: number;
  warningIssuesCount: number;
  passedChecksCount: number;
  startedAt: string;
  completedAt?: string;
  durationSeconds?: number;
  technicalOverview?: TechnicalOverview;
  issues?: SEOIssue[];
  aeoAnalysis?: AEOAnalysisItem[];
  recommendations?: Recommendation[];
  pages?: AuditPage[];
}
