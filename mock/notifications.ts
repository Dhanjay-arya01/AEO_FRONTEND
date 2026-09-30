// MOCK DATA ONLY
// Replace with GET /api/notifications when backend is connected.

export interface NotificationItem {
  id: string;
  type: 'audit_completed' | 'ranking_changed' | 'pipeline_failed' | 'new_recommendation' | 'worker_status';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  link?: string;
  severity: 'info' | 'success' | 'warning' | 'error';
}

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_01',
    type: 'audit_completed',
    title: 'Audit Complete: Acme AI',
    message: 'SEO score 78/100, AEO score 72/100 across 32 analyzed pages. 2 critical issues require attention.',
    timestamp: '12 minutes ago',
    read: false,
    link: '/dashboard/audits/audit_3821',
    severity: 'success',
  },
  {
    id: 'notif_02',
    type: 'ranking_changed',
    title: 'Keyword Position Improved',
    message: '"AI mock interview" climbed +3 positions to #4 on Google search.',
    timestamp: '45 minutes ago',
    read: false,
    link: '/dashboard/rankings',
    severity: 'info',
  },
  {
    id: 'notif_03',
    type: 'new_recommendation',
    title: 'New AEO Opportunity Detected',
    message: 'Adding FAQ schema to enterprise pricing could yield an estimated +12–18% visibility gain.',
    timestamp: '2 hours ago',
    read: true,
    link: '/dashboard/predictions',
    severity: 'info',
  },
  {
    id: 'notif_04',
    type: 'pipeline_failed',
    title: 'Audit Retry Triggered: Ridge Studio',
    message: 'Crawl worker timed out after 3 retries due to target server 504 gateway response.',
    timestamp: '4 hours ago',
    read: true,
    link: '/admin/queues',
    severity: 'error',
  },
  {
    id: 'notif_05',
    type: 'worker_status',
    title: 'Audit Worker Pool Scaled',
    message: '6 of 6 background workers online. Queue latency is currently optimal at 82ms.',
    timestamp: '6 hours ago',
    read: true,
    link: '/admin/health',
    severity: 'info',
  },
];
