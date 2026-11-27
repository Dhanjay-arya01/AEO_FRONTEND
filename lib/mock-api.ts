// MOCK API LAYER
// ============================================================================
// Replace the internal implementations below with real fetch('/api/...') calls
// when connecting to the production backend, microservices, and databases.
// ============================================================================

export type { User, SessionUser } from '@/types/user';
export type { Project } from '@/types/project';
export type { Audit } from '@/types/audit';
export type { PipelineJob, PipelineLog } from '@/types/pipeline';
export type { KeywordRanking } from '@/mock/rankings';
export type { AIPrediction } from '@/mock/predictions';
export type { NotificationItem } from '@/mock/notifications';
export type { WorkerHealth, ServiceHealth, QueueStats, DLQJob, SystemLog, AdminOverviewStats } from '@/types/admin';

import type { User, SessionUser } from '@/types/user';
import type { Project } from '@/types/project';
import type { Audit } from '@/types/audit';
import type { PipelineJob, PipelineLog } from '@/types/pipeline';
import type { KeywordRanking } from '@/mock/rankings';
import type { AIPrediction } from '@/mock/predictions';
import type { NotificationItem } from '@/mock/notifications';
import type { WorkerHealth, ServiceHealth, QueueStats, DLQJob, SystemLog, AdminOverviewStats } from '@/types/admin';

import { MOCK_USERS } from '@/mock/users';
import { MOCK_PROJECTS } from '@/mock/projects';
import { MOCK_AUDITS } from '@/mock/audits';
import { MOCK_PIPELINE_JOBS, MOCK_PIPELINE_LOGS } from '@/mock/pipeline';
import { MOCK_RANKINGS } from '@/mock/rankings';
import { MOCK_PREDICTIONS } from '@/mock/predictions';
import { MOCK_NOTIFICATIONS } from '@/mock/notifications';
import { MOCK_WORKERS, MOCK_SERVICES } from '@/mock/workers';
import { MOCK_QUEUES, MOCK_DLQ } from '@/mock/queues';
import { MOCK_SYSTEM_LOGS } from '@/mock/logs';

// Helper for simulated network latency
const delay = (ms = 80) => new Promise(res => setTimeout(res, ms));

// Session storage key
const SESSION_STORAGE_KEY = 'clearflow_session_user';

export async function getCurrentUser(): Promise<SessionUser> {
  // MOCK AUTHENTICATION: Reads from localStorage if in browser, defaults to Alex Morgan (USER)
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(SESSION_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
  }
  return {
    id: 'usr_01',
    name: 'Alex Morgan',
    email: 'alex@example.com',
    role: 'USER',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  };
}

export async function setSessionUser(user: SessionUser): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(user));
  }
}

export async function clearSessionUser(): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }
}

export async function getProjects(): Promise<Project[]> {
  await delay(50);
  return [...MOCK_PROJECTS];
}

export async function getProjectById(projectId: string): Promise<Project | null> {
  await delay(40);
  const found = MOCK_PROJECTS.find(p => p.id === projectId);
  return found ? { ...found } : null;
}

export async function getAudits(projectId?: string): Promise<Audit[]> {
  await delay(60);
  if (projectId) {
    return MOCK_AUDITS.filter(a => a.projectId === projectId);
  }
  return [...MOCK_AUDITS];
}

export async function getAudit(auditId: string): Promise<Audit | null> {
  await delay(60);
  const found = MOCK_AUDITS.find(a => a.id === auditId);
  return found ? { ...found } : null;
}

export async function getPipeline(): Promise<PipelineJob[]> {
  await delay(50);
  return [...MOCK_PIPELINE_JOBS];
}

export async function getPipelineLogs(auditId?: string, stage?: string): Promise<PipelineLog[]> {
  await delay(30);
  let logs = [...MOCK_PIPELINE_LOGS];
  if (auditId && auditId !== 'ALL') {
    logs = logs.filter(l => l.auditId === auditId);
  }
  if (stage && stage !== 'ALL') {
    logs = logs.filter(l => l.stage.toUpperCase() === stage.toUpperCase());
  }
  return logs;
}

export async function getRankings(): Promise<KeywordRanking[]> {
  await delay(50);
  return [...MOCK_RANKINGS];
}

export async function getPredictions(): Promise<AIPrediction[]> {
  await delay(50);
  return [...MOCK_PREDICTIONS];
}

export async function getNotifications(): Promise<NotificationItem[]> {
  await delay(40);
  return [...MOCK_NOTIFICATIONS];
}

export async function getUsers(): Promise<User[]> {
  await delay(50);
  return [...MOCK_USERS];
}

export async function getWorkers(): Promise<WorkerHealth[]> {
  await delay(50);
  return [...MOCK_WORKERS];
}

export async function getServices(): Promise<ServiceHealth[]> {
  await delay(40);
  return [...MOCK_SERVICES];
}

export async function getQueues(): Promise<QueueStats[]> {
  await delay(50);
  return [...MOCK_QUEUES];
}

export async function getDLQ(): Promise<DLQJob[]> {
  await delay(50);
  return [...MOCK_DLQ];
}

export async function getSystemLogs(level?: string, service?: string, search?: string): Promise<SystemLog[]> {
  await delay(60);
  let logs = [...MOCK_SYSTEM_LOGS];
  if (level && level !== 'ALL') {
    logs = logs.filter(l => l.level.toLowerCase() === level.toLowerCase());
  }
  if (service && service !== 'ALL') {
    logs = logs.filter(l => l.service.toLowerCase().includes(service.toLowerCase()));
  }
  if (search && search.trim() !== '') {
    const q = search.toLowerCase();
    logs = logs.filter(l => l.message.toLowerCase().includes(q) || l.auditId?.toLowerCase().includes(q) || l.jobId?.toLowerCase().includes(q));
  }
  return logs;
}

export async function getAdminOverviewStats(): Promise<AdminOverviewStats> {
  await delay(40);
  return {
    totalUsers: 1284,
    activeProjects: 326,
    runningAudits: 18,
    completedAudits: 4920,
    failedJobs: 12,
    totalQueueJobs: 77,
    systemHealthScore: 99.8,
  };
}

// Mock mutation operations
export async function retryQueueJob(queueName: string, jobId: string): Promise<{ success: boolean; message: string }> {
  await delay(300);
  return { success: true, message: `Job ${jobId} successfully requeued in ${queueName} queue.` };
}

export async function removeQueueJob(queueName: string, jobId: string): Promise<{ success: boolean; message: string }> {
  await delay(250);
  return { success: true, message: `Job ${jobId} removed from ${queueName}.` };
}

export async function pauseQueue(queueName: string): Promise<{ success: boolean; isPaused: boolean }> {
  await delay(200);
  return { success: true, isPaused: true };
}

export async function resumeQueue(queueName: string): Promise<{ success: boolean; isPaused: boolean }> {
  await delay(200);
  return { success: true, isPaused: false };
}
