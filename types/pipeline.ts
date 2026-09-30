export type PipelineStage = 
  | 'QUEUED'
  | 'CRAWLING'
  | 'SEO_ANALYSIS'
  | 'AEO_ANALYSIS'
  | 'RESEARCHING'
  | 'INDEXING'
  | 'GENERATING'
  | 'VALIDATING'
  | 'COMPLETED'
  | 'FAILED';

export interface StageStatus {
  stage: PipelineStage;
  label: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
  startedAt?: string;
  completedAt?: string;
  progressPercent: number;
  message?: string;
}

export interface PipelineJob {
  id: string;
  auditId: string;
  projectId: string;
  projectName: string;
  domain: string;
  currentStage: PipelineStage;
  overallProgress: number; // 0 - 100
  startedAt: string;
  updatedAt: string;
  workerId: string;
  stages: StageStatus[];
  error?: string;
}

export interface PipelineLog {
  id: string;
  auditId: string;
  jobId: string;
  timestamp: string;
  stage: PipelineStage;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  message: string;
  metadata?: Record<string, unknown>;
}
