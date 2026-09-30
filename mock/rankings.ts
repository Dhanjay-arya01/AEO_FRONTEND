// MOCK DATA ONLY
// Replace with GET /api/rankings when backend search console / serp API is connected.

export interface KeywordRanking {
  id: string;
  keyword: string;
  currentPosition: number;
  previousPosition: number;
  movement: number; // positive = gained positions, negative = dropped
  searchVolume: number;
  visibilityScore: number;
  bestUrl: string;
  intent: 'Commercial' | 'Informational' | 'Transactional' | 'Navigational';
  updatedAt: string;
}

export const MOCK_RANKINGS: KeywordRanking[] = [
  {
    id: 'kw_01',
    keyword: 'AI mock interview',
    currentPosition: 4,
    previousPosition: 7,
    movement: 3,
    searchVolume: 8400,
    visibilityScore: 88,
    bestUrl: 'https://interviewpro.ai/mock-interview',
    intent: 'Commercial',
    updatedAt: '2026-04-22',
  },
  {
    id: 'kw_02',
    keyword: 'AI interview platform',
    currentPosition: 8,
    previousPosition: 11,
    movement: 3,
    searchVolume: 5900,
    visibilityScore: 72,
    bestUrl: 'https://interviewpro.ai/platform',
    intent: 'Commercial',
    updatedAt: '2026-04-22',
  },
  {
    id: 'kw_03',
    keyword: 'mock interview AI',
    currentPosition: 11,
    previousPosition: 9,
    movement: -2,
    searchVolume: 3200,
    visibilityScore: 61,
    bestUrl: 'https://interviewpro.ai/',
    intent: 'Informational',
    updatedAt: '2026-04-21',
  },
  {
    id: 'kw_04',
    keyword: 'AI interview practice',
    currentPosition: 6,
    previousPosition: 8,
    movement: 2,
    searchVolume: 2100,
    visibilityScore: 79,
    bestUrl: 'https://interviewpro.ai/practice',
    intent: 'Transactional',
    updatedAt: '2026-04-22',
  },
  {
    id: 'kw_05',
    keyword: 'software engineer behavioral questions AI',
    currentPosition: 3,
    previousPosition: 5,
    movement: 2,
    searchVolume: 1800,
    visibilityScore: 94,
    bestUrl: 'https://interviewpro.ai/questions/behavioral',
    intent: 'Informational',
    updatedAt: '2026-04-20',
  },
  {
    id: 'kw_06',
    keyword: 'system design interview simulation',
    currentPosition: 14,
    previousPosition: 18,
    movement: 4,
    searchVolume: 4100,
    visibilityScore: 54,
    bestUrl: 'https://interviewpro.ai/system-design',
    intent: 'Commercial',
    updatedAt: '2026-04-20',
  },
];
