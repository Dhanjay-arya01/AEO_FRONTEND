export interface WorkerHealth {
  id: string;
  name: string;
  type: 'crawler' | 'seo_analyzer' | 'aeo_analyzer' | 'rag_indexer' | 'generator';
  status: 'HEALTHY' | 'DEGRADED' | 'OFFLINE';
  uptime: string;
  cpuUsage: number; // 0 - 100
  memoryUsage: number; // 0 - 100
  activeJobs: number;
  completedJobs: number;
  failedJobs: number;
  latencyMs: number;
  jobsPerMinute: number;
}

export interface ServiceHealth {
  name: string;
  category: 'core' | 'database' | 'worker' | 'ai';
  status: 'HEALTHY' | 'DEGRADED' | 'DOWN';
  latencyMs: number;
  uptimePercent: number;
  lastChecked: string;
  notes?: string;
}

export type QueueName = 
  | 'audit'
  | 'crawl'
  | 'seo'
  | 'aeo'
  | 'research'
  | 'embedding'
  | 'generation'
  | 'validation';

export interface QueueStats {
  name: QueueName;
  label: string;
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  delayed: number;
  isPaused: boolean;
}

export interface DLQJob {
  id: string;
  queue: QueueName;
  jobId: string;
  auditId: string;
  domain: string;
  reason: string;
  retries: number;
  maxRetries: number;
  failedAt: string;
  payload: Record<string, unknown>;
  stackTrace: string;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  service: string;
  auditId?: string;
  jobId?: string;
  message: string;
  durationMs?: number;
  details?: Record<string, unknown>;
}

export interface AdminOverviewStats {
  totalUsers: number;
  activeProjects: number;
  runningAudits: number;
  completedAudits: number;
  failedJobs: number;
  totalQueueJobs: number;
  systemHealthScore: number;
}
