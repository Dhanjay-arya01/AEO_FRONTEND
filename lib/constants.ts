export const APP_CONFIG = {
  name: 'Clearflow',
  fullName: 'Clearflow AI-Powered SEO + AEO Platform',
  tagline: 'Understand how your website performs in search and answer engines.',
  version: '2.4.0',
};

export const PIPELINE_STAGES = [
  { id: 'QUEUED', label: 'Queued', description: 'Job scheduled in worker queue' },
  { id: 'CRAWLING', label: 'Crawling', description: 'Headless browser DOM extraction & discovery' },
  { id: 'SEO_ANALYSIS', label: 'SEO Analysis', description: 'Technical & on-page heuristics scan' },
  { id: 'AEO_ANALYSIS', label: 'AEO Analysis', description: 'LLM search query & intent mapping' },
  { id: 'RESEARCHING', label: 'Researching', description: 'Web search & competitor benchmarking' },
  { id: 'INDEXING', label: 'Indexing & RAG', description: 'Dense embeddings & knowledge graph synthesis' },
  { id: 'GENERATING', label: 'Generating', description: 'AI recommendation synthesis' },
  { id: 'VALIDATING', label: 'Validating', description: 'Heuristic cross-check & sanity verification' },
  { id: 'COMPLETED', label: 'Completed', description: 'Report packaged & ready for review' },
] as const;

export const USER_NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: 'LayoutDashboard' },
  { href: '/dashboard/pipeline', label: 'Pipeline', icon: 'Zap' },
  { href: '/dashboard/projects', label: 'Projects', icon: 'Globe2' },
  { href: '/dashboard/audits', label: 'Audits', icon: 'FileSearch' },
  { href: '/dashboard/rankings', label: 'Rankings', icon: 'LineChart' },
  { href: '/dashboard/predictions', label: 'Predictions', icon: 'Sparkles' },
  { href: '/dashboard/notifications', label: 'Notifications', icon: 'Bell' },
  { href: '/dashboard/settings', label: 'Settings', icon: 'Settings' },
];

export const ADMIN_NAV_ITEMS = [
  { href: '/admin', label: 'Overview', icon: 'LayoutDashboard' },
  { href: '/admin/pipeline', label: 'Pipeline', icon: 'Zap' },
  { href: '/admin/audits', label: 'Audits', icon: 'FileSearch' },
  { href: '/admin/users', label: 'Users', icon: 'Users' },
  { href: '/admin/health', label: 'Health', icon: 'Activity' },
  { href: '/admin/queues', label: 'Queues', icon: 'Layers' },
  { href: '/admin/logs', label: 'Logs', icon: 'Terminal' },
];
