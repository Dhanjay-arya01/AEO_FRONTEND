export type BlogCategory =
  | 'AEO'
  | 'GEO'
  | 'SEO'
  | 'AI Search'
  | 'Content Strategy'
  | 'Lead Generation';

export interface BlogComparisonRow {
  dimension: string;
  traditionalSeo: string;
  aeoAndGeo: string;
}

export interface BlogSection {
  id: string;
  heading: string;
  body: string[];
  bullets?: string[];
  comparisonTable?: BlogComparisonRow[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  categoryLabel: string;
  image: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  isFeatured?: boolean;
  quickAnswer: string;
  sections: BlogSection[];
  faqs: BlogFaqItem[];
  relatedSlugs: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-is-answer-engine-optimization-aeo',
    title: 'The Complete Guide to Answer Engine Optimization (AEO)',
    subtitle:
      'Discover how AI-powered search is changing the way people find information, how answer engines understand website content, and how to improve your AI search readiness.',
    category: 'AEO',
    categoryLabel: 'Answer Engine Optimization',
    image: '/blog/aeo-guide.jpg',
    readTime: '8 min read',
    publishedAt: 'Nov 24, 2026',
    updatedAt: 'Nov 28, 2026',
    author: 'Clearflow Editorial Team',
    isFeatured: true,
    quickAnswer:
      'Answer Engine Optimization (AEO) is the practice of making website content clear, structured, and directly answer-focused so AI-powered search engines and assistants can easily extract, verify, and reference your information when responding to user questions.',
    sections: [
      {
        id: 'what-is-aeo',
        heading: 'What Is Answer Engine Optimization (AEO)?',
        body: [
          'Answer Engine Optimization (AEO) focuses on structuring website content so modern search systems—including AI Overviews, ChatGPT Search, Perplexity, and Claude—can interpret what your product does, who it serves, and which concrete customer questions it answers.',
          'While traditional SEO focuses heavily on keyword alignment and link signals to earn ranked blue links, AEO optimizes for answer extraction, clarity, and source credibility.',
        ],
      },
      {
        id: 'why-aeo-matters',
        heading: 'Why Does AEO Matter Today?',
        body: [
          'Search behavior has shifted from fragmented two-word keyword queries to full conversational prompts. Buyers now ask complete evaluation questions—comparing tools, pricing models, and technical trade-offs—and expect one clear synthesized answer.',
        ],
        bullets: [
          'Conversational engines synthesize information from multiple relevant sources into a concise summary.',
          'Vague hero slogans and buried PDFs make it hard for retrieval models to confirm factual details.',
          'Well-structured FAQ sections and clear definitions reduce ambiguity for both human readers and AI crawlers.',
        ],
      },
      {
        id: 'seo-vs-aeo',
        heading: 'SEO vs. AEO: How They Work Together',
        body: [
          'AEO does not replace SEO. Instead, deterministic technical SEO forms the foundation that allows search crawlers and LLM fetchers to access your content in the first place.',
        ],
        comparisonTable: [
          {
            dimension: 'Primary Goal',
            traditionalSeo: 'Improve organic search discoverability in ranked web results',
            aeoAndGeo: 'Improve content clarity and readiness for synthesized AI answers',
          },
          {
            dimension: 'Core Unit',
            traditionalSeo: 'Keywords, page URLs, metadata, and link architecture',
            aeoAndGeo: 'Direct question-and-answer blocks, entities, and structured facts',
          },
          {
            dimension: 'Technical Dependency',
            traditionalSeo: 'Crawlability, status codes, canonicals, sitemaps',
            aeoAndGeo: 'Clean semantic HTML, JSON-LD schema, unambiguous page copy',
          },
        ],
      },
      {
        id: 'how-aeo-works',
        heading: 'How Answer Engines Evaluate and Reference Pages',
        body: [
          'When an answer engine retrieves web pages to respond to a user prompt, it breaks documents into semantic passages and looks for concise, factual explanations supported by clear headings.',
        ],
        callout: {
          label: 'Editorial Checklist',
          text: 'Open each major page section with a direct 2–3 sentence answer to a real customer question before expanding into deeper supporting details.',
        },
      },
      {
        id: 'optimization-checklist',
        heading: 'Practical AEO Optimization Checklist',
        body: [
          'You can strengthen answer readiness across your high-intent commercial pages by applying five practical improvements:',
        ],
        bullets: [
          'Publish clear, plain-language product definitions in HTML near the top of key pages.',
          'Add dedicated FAQ sections answering pricing, cancellation, onboarding, and integration questions.',
          'Use clean H2 and H3 headings phrased around the real questions buyers ask.',
          'Include Article, FAQPage, and Organization JSON-LD structured data where appropriate.',
          'Verify that robots.txt and server rendering do not block legitimate search and AI crawlers.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is AEO different from traditional SEO?',
        answer:
          'Yes. Traditional SEO focuses on crawlability and ranking web pages for search queries, while AEO focuses on structuring direct, unambiguous answers so AI engines can extract and reference them accurately.',
      },
      {
        question: 'Can AEO improve AI citation readiness?',
        answer:
          'Making your content clearer, well-structured, and explicitly tied to real customer questions improves how easily answer engines understand and reference your pages, though no tool can guarantee citations.',
      },
    ],
    relatedSlugs: [
      'chatgpt-search-geo-optimization-playbook',
      'technical-seo-for-google-and-ai-crawlers',
    ],
  },
  {
    slug: 'chatgpt-search-geo-optimization-playbook',
    title: 'How to Optimize Your Website for ChatGPT Search',
    subtitle:
      'Practical Generative Engine Optimization (GEO) strategies for improving content discoverability and answer readiness across AI search platforms.',
    category: 'GEO',
    categoryLabel: 'Generative Engine Optimization',
    image: '/blog/geo-chatgpt.jpg',
    readTime: '7 min read',
    publishedAt: 'Nov 20, 2026',
    updatedAt: 'Nov 25, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'Optimizing for ChatGPT Search requires clean HTML crawlability for search crawlers like OAI-SearchBot, unambiguous product positioning, transparent commercial details, and concise comparison or FAQ structures.',
    sections: [
      {
        id: 'understanding-geo',
        heading: 'What Generative Engine Optimization (GEO) Covers',
        body: [
          'Generative Engine Optimization (GEO) focuses on how generative search platforms retrieve, interpret, and synthesize web sources. When users ask ChatGPT Search or Perplexity for software comparisons or implementation advice, the system searches live web indexes and selects passages that clearly match the intent.',
        ],
      },
      {
        id: 'crawler-access',
        heading: 'Verify Search Crawler Access and HTML Clarity',
        body: [
          'Before optimizing copy, confirm that search crawlers can actually read your pages without timing out or hitting blocked directives.',
        ],
        bullets: [
          'Inspect robots.txt directives for Googlebot, OAI-SearchBot, and PerplexityBot.',
          'Ensure core headings, product descriptions, and pricing details exist in server-rendered HTML.',
          'Keep XML sitemaps clean and limited to canonical indexable URLs.',
        ],
      },
      {
        id: 'structured-clarity',
        heading: 'Write for Retrieval and Semantic Precision',
        body: [
          'Ambiguous marketing claims do not translate well into generative summaries. Replace generic buzzwords with explicit statements describing your category, target users, core capabilities, and constraints.',
        ],
        callout: {
          label: 'Content Clarity Tip',
          text: 'Include concrete comparison tables and scannable checklists so answer engines can distinguish your offering cleanly from alternatives.',
        },
      },
    ],
    faqs: [
      {
        question: 'Does GEO require completely separate content from SEO?',
        answer:
          'No. Strong GEO builds on solid SEO fundamentals—clean URLs, structured headings, and fast HTML delivery—while adding stronger focus on direct answers and entity clarity.',
      },
    ],
    relatedSlugs: [
      'what-is-answer-engine-optimization-aeo',
      'seo-vs-aeo-vs-geo-differences',
    ],
  },
  {
    slug: 'technical-seo-for-google-and-ai-crawlers',
    title: 'Technical SEO Checklist for Google and AI Search',
    subtitle:
      'Improve crawlability, indexing readiness, metadata, and website structure with practical deterministic technical checks.',
    category: 'SEO',
    categoryLabel: 'Technical SEO',
    image: '/blog/technical-seo.jpg',
    readTime: '5 min read',
    publishedAt: 'Nov 16, 2026',
    updatedAt: 'Nov 22, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'A reliable technical SEO foundation ensures every important page returns a 200 status code, uses clean self-referencing canonical URLs, maintains a single logical H1 heading hierarchy, and exposes structured metadata.',
    sections: [
      {
        id: 'why-technical-seo-matters',
        heading: 'Why Technical Hygiene Comes First',
        body: [
          'Great content underperforms when search bots encounter redirect chains, missing canonical tags, broken internal links, or orphaned landing pages. Deterministic technical SEO checks isolate these exact errors quickly without guesswork.',
        ],
      },
      {
        id: 'core-checks',
        heading: 'Essential Technical Checks to Audit Regularly',
        body: [
          'Prioritize deterministic fixes that directly govern how crawlers index and interpret your website:',
        ],
        bullets: [
          'Status codes: Confirm commercial and editorial pages return 200 OK without unexpected 3xx loops or 4xx errors.',
          'Canonical URLs: Prevent duplicate authority splitting across URL parameters or trailing slashes.',
          'Title & meta description tags: Ensure every indexable page has a unique, descriptive title and meta summary.',
          'Heading hierarchy: Maintain one clear H1 per page followed by ordered H2 and H3 subheadings.',
          'Internal linking & sitemaps: Connect supporting articles back to cornerstone pillar guides.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why run deterministic SEO checks alongside AI analysis?',
        answer:
          'Objective technical issues like missing canonical tags or broken HTTP responses are binary rules that should be checked deterministically rather than left to AI estimation.',
      },
    ],
    relatedSlugs: [
      'what-is-answer-engine-optimization-aeo',
      'how-to-find-content-gaps-for-ai-search',
    ],
  },
  {
    slug: 'how-seo-and-aeo-generate-qualified-leads',
    title: 'How SEO and AEO Support B2B Lead Generation',
    subtitle:
      'Learn how search discoverability, commercial intent alignment, and answer-focused content work together to support organic customer acquisition.',
    category: 'Lead Generation',
    categoryLabel: 'Lead Generation',
    image: '/blog/lead-gen.jpg',
    readTime: '6 min read',
    publishedAt: 'Nov 10, 2026',
    updatedAt: 'Nov 18, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'Connecting high-intent search topics with clear product explanations and transparent comparison or FAQ content helps attract qualified buyers who are actively evaluating solutions.',
    sections: [
      {
        id: 'beyond-vanity-traffic',
        heading: 'Moving Beyond Broad Glossary Traffic',
        body: [
          'High pageviews from broad top-of-funnel definitions rarely translate into product signups. Stronger B2B organic funnels map content directly to real evaluation questions buyers ask before choosing a tool.',
        ],
      },
      {
        id: 'three-part-framework',
        heading: 'Aligning Educational Depth With Commercial Clarity',
        body: [
          'Effective educational articles build authority first and connect naturally to product workflows where relevant:',
        ],
        bullets: [
          'Address real operational bottlenecks buyers recognize immediately.',
          'Provide transparent implementation steps and checklists readers can verify.',
          'Answer commercial questions (compatibility, pricing structure, limitations) directly on landing pages.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do SEO and AEO work together in customer acquisition?',
        answer:
          'SEO brings discoverability in traditional search results, while AEO ensures your answers are clear when buyers ask conversational tools to evaluate options.',
      },
    ],
    relatedSlugs: [
      'what-is-answer-engine-optimization-aeo',
      'how-to-find-content-gaps-for-ai-search',
    ],
  },
  {
    slug: 'seo-vs-aeo-vs-geo-differences',
    title: 'SEO vs. AEO vs. GEO: Understanding Modern Search Visibility',
    subtitle:
      'A clear breakdown of how Search Engine Optimization, Answer Engine Optimization, and Generative Engine Optimization overlap and differ.',
    category: 'AI Search',
    categoryLabel: 'AI Search',
    image: '/blog/geo-chatgpt.jpg',
    readTime: '5 min read',
    publishedAt: 'Nov 06, 2026',
    updatedAt: 'Nov 15, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'SEO optimizes pages for traditional search engine rankings, AEO structures content to directly answer user questions, and GEO improves readiness for synthesis inside generative AI search experiences.',
    sections: [
      {
        id: 'three-disciplines',
        heading: 'One Search Ecosystem, Three Lenses',
        body: [
          'Rather than treating SEO, AEO, and GEO as competing buzzwords, think of them as complementary layers of the same discoverability stack.',
        ],
        comparisonTable: [
          {
            dimension: 'SEO',
            traditionalSeo: 'Technical health, indexation, keywords, and internal link equity',
            aeoAndGeo: 'Foundation required for any search crawler to reach your site',
          },
          {
            dimension: 'AEO',
            traditionalSeo: 'Featured snippets & structured Q&A readability',
            aeoAndGeo: 'Direct answers to explicit customer questions',
          },
          {
            dimension: 'GEO',
            traditionalSeo: 'Multi-source retrieval & semantic entity clarity',
            aeoAndGeo: 'Helping generative models synthesize accurate product context',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Which should a growing SaaS team focus on first?',
        answer:
          'Start by fixing technical SEO blockers so pages are cleanly indexed, then layer AEO and GEO improvements onto your core product, pricing, and comparison pages.',
      },
    ],
    relatedSlugs: [
      'what-is-answer-engine-optimization-aeo',
      'chatgpt-search-geo-optimization-playbook',
    ],
  },
  {
    slug: 'how-to-find-content-gaps-for-ai-search',
    title: 'How to Find Content Gaps and Unanswered Customer Questions',
    subtitle:
      'Use structured content audits and search research to discover topics your audience asks about that your pages fail to address clearly.',
    category: 'Content Strategy',
    categoryLabel: 'Content Strategy',
    image: '/blog/technical-seo.jpg',
    readTime: '6 min read',
    publishedAt: 'Nov 02, 2026',
    updatedAt: 'Nov 12, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'Finding content gaps involves comparing real customer search queries and competitor topic coverage against your existing page headings to spot missing definitions, comparisons, and FAQ sections.',
    sections: [
      {
        id: 'spotting-gaps',
        heading: 'Where Content Gaps Usually Hide',
        body: [
          'Most websites explain what their product does in abstract terms while omitting practical specifics buyers ask during evaluation—such as security practices, onboarding time, supported integrations, or plan limitations.',
        ],
        bullets: [
          'Audit sales and support tickets for recurring pre-purchase questions.',
          'Compare your key landing pages against topic expectations in live search results.',
          'Organize guides into connected pillar-and-cluster hubs with clear internal links.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How often should teams review content gaps?',
        answer:
          'Reviewing content gaps quarterly—or whenever you launch major product capabilities or pricing changes—keeps documentation and landing pages aligned with real buyer questions.',
      },
    ],
    relatedSlugs: [
      'what-is-answer-engine-optimization-aeo',
      'how-seo-and-aeo-generate-qualified-leads',
    ],
  },
  {
    slug: 'organic-traffic-growth-pillar-clusters-strategy',
    title: 'How Topic Clusters and Pillar Pages Drive Compounding Organic Traffic',
    subtitle:
      'Build topical authority across search engines and AI systems by connecting cornerstone guides with supporting problem-solving articles.',
    category: 'Content Strategy',
    categoryLabel: 'Content Strategy',
    image: '/blog/technical-seo.jpg',
    readTime: '7 min read',
    publishedAt: 'Oct 28, 2026',
    updatedAt: 'Nov 10, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'Topic clusters organize your website around one broad pillar guide linked to focused supporting articles, helping search crawlers understand subject depth while guiding readers toward conversion pages.',
    sections: [
      {
        id: 'why-clusters-outperform',
        heading: 'Why Isolated Blog Posts Struggle to Grow Organic Traffic',
        body: [
          'Publishing disconnected one-off posts leaves search engines guessing which topic your site actually specializes in. Without strong internal links back to a core pillar guide, link equity stays fragmented and traffic plateaus.',
        ],
      },
      {
        id: 'pillar-architecture',
        heading: 'Structuring Pillar Pages and Supporting Clusters',
        body: [
          'A clean topic cluster pairs one comprehensive hub article with 5–8 targeted deep-dives answering specific technical or commercial sub-questions:',
        ],
        bullets: [
          'Choose a core commercial theme such as Technical SEO, Answer Engine Optimization, or Organic Lead Generation.',
          'Create a thorough pillar guide covering fundamentals, definitions, and workflows.',
          'Link every supporting article back to the pillar guide and across sibling articles with descriptive anchor text.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do topic clusters help AI search discovery as well as Google SEO?',
        answer:
          'When multiple interconnected pages clearly define related entities and workflows, both search crawlers and generative models gain stronger confidence in your topical expertise.',
      },
    ],
    relatedSlugs: [
      'how-to-find-content-gaps-for-ai-search',
      'converting-organic-traffic-into-saas-leads',
    ],
  },
  {
    slug: 'converting-organic-traffic-into-saas-leads',
    title: 'Turning Organic Search Visits Into Qualified SaaS Leads',
    subtitle:
      'Bridge the gap between informational blog readers and high-intent product signups using clear problem framing and diagnostic CTAs.',
    category: 'Lead Generation',
    categoryLabel: 'Lead Generation',
    image: '/blog/lead-gen.jpg',
    readTime: '6 min read',
    publishedAt: 'Oct 22, 2026',
    updatedAt: 'Nov 08, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'Converting organic search traffic requires matching content to real buyer pain points, demonstrating practical solutions transparently, and offering a low-friction interactive next step such as a free website audit.',
    sections: [
      {
        id: 'intent-alignment',
        heading: 'Target Commercial Evaluation Queries First',
        body: [
          'Visitors searching how to audit their website, fix crawl issues, or improve answer readiness already experience the exact problem your software solves. Focusing editorial energy on high-intent workflows produces healthier lead quality than chasing broad news keywords.',
        ],
      },
      {
        id: 'conversion-bridges',
        heading: 'Replace Generic Popups With Context-Matched Diagnostics',
        body: [
          'Instead of interrupting readers with unrelated newsletter banners, place an interactive diagnostic next step inside the conclusion of educational guides:',
        ],
        bullets: [
          'Explain the manual workflow transparently so readers build trust in your methodology.',
          'Show concrete before-and-after page examples demonstrating what good looks like.',
          'Offer a direct automated check where visitors can evaluate their own domain immediately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should educational blog posts include product CTAs?',
        answer:
          'Yes, when placed naturally after delivering genuine educational value—such as inviting readers to audit the exact issues discussed in the guide.',
      },
    ],
    relatedSlugs: [
      'how-seo-and-aeo-generate-qualified-leads',
      'saas-landing-page-optimization-for-growth',
    ],
  },
  {
    slug: 'saas-landing-page-optimization-for-growth',
    title: 'How to Optimize SaaS Landing Pages for Search and AI Discovery',
    subtitle:
      'Structure product pages, comparison tables, and commercial FAQs so both organic searchers and AI assistants understand your value.',
    category: 'GEO',
    categoryLabel: 'Generative Engine Optimization',
    image: '/blog/aeo-guide.jpg',
    readTime: '6 min read',
    publishedAt: 'Oct 15, 2026',
    updatedAt: 'Nov 04, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'High-converting SaaS landing pages pair clear category definitions and transparent feature tables with commercial FAQ sections that answer buyer questions about pricing, onboarding, and integrations directly in HTML.',
    sections: [
      {
        id: 'clarity-above-abstraction',
        heading: 'Lead With Explicit Category and Use-Case Statements',
        body: [
          'Clever slogans rarely tell search engines or prospective buyers what your software actually does. State clearly who the product is built for, what problems it audits or automates, and how teams get started.',
        ],
      },
      {
        id: 'commercial-faqs',
        heading: 'Include Transparent Commercial FAQ Sections',
        body: [
          'Buyers comparing tools frequently look for straightforward answers on plan limits, cancellation terms, free trials, and setup complexity. Answering those directly improves user confidence and answer engine readiness.',
        ],
        bullets: [
          'Add concise H2/H3 headings describing core capabilities and target teams.',
          'Keep feature comparison tables readable in semantic HTML rather than embedded inside images.',
          'Ensure internal links connect feature pages cleanly with supporting guides.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do SaaS landing pages need long paragraphs to rank?',
        answer:
          'No. Scannable sections with clear definitions, structured lists, and direct answers to buyer questions typically outperform dense walls of generic copy.',
      },
    ],
    relatedSlugs: [
      'chatgpt-search-geo-optimization-playbook',
      'converting-organic-traffic-into-saas-leads',
    ],
  },
  {
    slug: 'reducing-cac-with-organic-seo-and-aeo',
    title: 'Building a Sustainable Organic Growth Engine Without Rising Ad Spend',
    subtitle:
      'Why compounding technical SEO hygiene and answer-focused content lower customer acquisition dependency over time.',
    category: 'Lead Generation',
    categoryLabel: 'Lead Generation',
    image: '/blog/lead-gen.jpg',
    readTime: '5 min read',
    publishedAt: 'Oct 08, 2026',
    updatedAt: 'Oct 30, 2026',
    author: 'Clearflow Editorial Team',
    quickAnswer:
      'Unlike paid advertising that stops producing leads when spend pauses, evergreen SEO and AEO content assets continue attracting organic searchers and AI-assisted buyers month after month.',
    sections: [
      {
        id: 'paid-vs-organic-compounding',
        heading: 'Why Paid Channels Alone Create Fragile Growth',
        body: [
          'Paid search and social auction costs fluctuate constantly, forcing teams to spend more each quarter just to maintain flat lead volume. Investing part of your growth effort into technical site health and authoritative search content creates durable assets you own.',
        ],
      },
      {
        id: 'maintaining-momentum',
        heading: 'Keep Growth Compounding With Ongoing Hygiene',
        body: [
          'Organic channels compound when teams continuously ship helpful guides while preventing silent technical regressions as websites evolve:',
        ],
        bullets: [
          'Monitor new releases so broken canonicals or missing metadata do not erase existing visibility.',
          'Refresh cornerstone articles as search behavior shifts toward conversational AI prompts.',
          'Connect educational hubs cleanly to free product trials or diagnostic audits.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How long does organic SEO and AEO take to build momentum?',
        answer:
          'Fixing technical crawl blockers can improve indexation relatively quickly, while publishing interconnected topic clusters typically builds compounding organic acquisition over several months.',
      },
    ],
    relatedSlugs: [
      'organic-traffic-growth-pillar-clusters-strategy',
      'how-seo-and-aeo-generate-qualified-leads',
    ],
  },
];

export const TOPIC_CLUSTERS: {
  category: BlogCategory;
  title: string;
  description: string;
}[] = [
  {
    category: 'SEO',
    title: 'Technical SEO',
    description:
      'Crawlability, indexing, canonical URLs, structured data, metadata and website architecture.',
  },
  {
    category: 'AEO',
    title: 'Answer Engine Optimization',
    description:
      'Answer completeness, FAQ strategies, semantic clarity and conversational search intent.',
  },
  {
    category: 'GEO',
    title: 'Generative Engine Optimization',
    description:
      'Content discoverability, AI citations, source credibility and generative search.',
  },
  {
    category: 'AI Search',
    title: 'AI Search Platforms',
    description:
      'ChatGPT Search, Perplexity, Gemini and Google AI Overviews.',
  },
  {
    category: 'Content Strategy',
    title: 'Content Strategy',
    description:
      'Content gaps, topical authority, keyword research and internal linking.',
  },
  {
    category: 'Lead Generation',
    title: 'Growth & Lead Generation',
    description:
      'Organic acquisition, commercial search intent and conversion strategies.',
  },
];

export function getPublishedCategories(): BlogCategory[] {
  const ordered: BlogCategory[] = [
    'SEO',
    'AEO',
    'GEO',
    'AI Search',
    'Content Strategy',
    'Lead Generation',
  ];
  return ordered.filter((cat) => BLOG_POSTS.some((p) => p.category === cat));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
