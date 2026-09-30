// MOCK DATA ONLY
// Replace with GET /api/predictions when AI prediction engine is connected.
// IMPORTANT PRODUCT LANGUAGE: All values represent AI-generated estimates and potential impact,
// NOT guaranteed ranking improvements.

export interface AIPrediction {
  id: string;
  recommendationTitle: string;
  category: 'AEO' | 'SEO' | 'Content' | 'Technical';
  potentialImpact: 'High' | 'Medium' | 'Low';
  estimatedVisibility: string;
  confidence: number;
  projectDomain: string;
  timeframe: string;
  description: string;
  actionItems: string[];
  caveat: string;
}

export const MOCK_PREDICTIONS: AIPrediction[] = [
  {
    id: 'pred_01',
    recommendationTitle: 'Improve FAQ coverage for AI Search Visibility',
    category: 'AEO',
    potentialImpact: 'High',
    estimatedVisibility: '+12% to +18%',
    confidence: 74,
    projectDomain: 'acme.ai',
    timeframe: '2–4 weeks post-indexing',
    description: 'Synthesizing FAQ schema across enterprise pricing and feature pages directly targets answer engine synthesis patterns in Perplexity and ChatGPT search.',
    actionItems: [
      'Generate FAQPage JSON-LD schema for 5 top service pages',
      'Address top 8 unanswered commercial intent queries',
      'Ensure answers are concise (<60 words) with source link',
    ],
    caveat: 'AI-generated estimate based on historical crawl and semantic alignment benchmarks. Actual outcomes vary by search algorithm updates.',
  },
  {
    id: 'pred_02',
    recommendationTitle: 'Add Side-by-Side Competitor Comparison Pages',
    category: 'Content',
    potentialImpact: 'High',
    estimatedVisibility: '+14% to +22%',
    confidence: 81,
    projectDomain: 'acme.ai',
    timeframe: '3–6 weeks post-indexing',
    description: 'Capturing alternative and comparison keyword intent matches high-intent enterprise buyers during their evaluation phase.',
    actionItems: [
      'Publish /compare/copilot and /compare/cursor-ai pages',
      'Include verified benchmarks and feature compatibility tables',
      'Add customer testimonial citations',
    ],
    caveat: 'Estimated visibility depends on competitor publishing velocity and domain authority balance.',
  },
  {
    id: 'pred_03',
    recommendationTitle: 'Fix Missing Meta Descriptions and Title Overlaps',
    category: 'SEO',
    potentialImpact: 'Medium',
    estimatedVisibility: '+5% to +9%',
    confidence: 92,
    projectDomain: 'acme.ai',
    timeframe: '1–2 weeks post-crawl',
    description: 'Resolving duplicate title tags across dynamic parameter pages prevents internal cannibalization and increases CTR.',
    actionItems: [
      'Implement canonical URL tags on all search & filter variations',
      'Truncate meta descriptions exceeding 160 characters',
      'Ensure distinct primary keyword on every page title',
    ],
    caveat: 'High confidence technical hygiene fix with predictable crawl budget efficiency improvements.',
  },
  {
    id: 'pred_04',
    recommendationTitle: 'Optimize Largest Contentful Paint (LCP) Under 2.5s',
    category: 'Technical',
    potentialImpact: 'Medium',
    estimatedVisibility: '+6% to +11%',
    confidence: 85,
    projectDomain: 'paperandpine.co',
    timeframe: 'Immediate upon deployment',
    description: 'Preloading hero WebP images and eliminating render-blocking CSS improves Core Web Vitals pass rates on mobile devices.',
    actionItems: [
      'Add priority attribute to hero visual',
      'Inline critical CSS and defer non-essential scripts',
      'Serve responsive WebP/AVIF formats',
    ],
    caveat: 'Core Web Vitals impact is a ranking factor confirmation, potential impact reflects mobile conversion retention.',
  },
];
