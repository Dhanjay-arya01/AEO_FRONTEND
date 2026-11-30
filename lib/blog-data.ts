export type BlogCategory = 'SEO' | 'AEO & GEO' | 'Lead Generation';

export interface BlogSection {
  heading: string;
  body: string[];
  bullets?: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  subtitle: string;
  category: BlogCategory;
  image: string;
  readTime: string;
  publishedAt: string;
  author: {
    name: string;
    role: string;
  };
  whyItMatters: string;
  howToApply: string;
  leadImpact: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-answer-engine-optimization-matters',
    title: 'Answer Engine Optimization (AEO): Why Being Cited by AI Beats Ranking #4 on Google',
    subtitle:
      'Learn why buyers increasingly ask ChatGPT and Perplexity before searching Google—and how to structure your site to improve your content readiness for AI citations.',
    category: 'AEO & GEO',
    image: '/blog/aeo-guide.jpg',
    readTime: '6 min read',
    publishedAt: 'Nov 24, 2026',
    author: {
      name: 'Elena Vance',
      role: 'Head of Search Intelligence',
    },
    whyItMatters:
      'AI answer engines synthesize information from relevant sources instead of only showing 10 blue links. Clear, structured facts determine whether your brand is included.',
    howToApply:
      'Publish direct question-and-answer headings, FAQPage JSON-LD schema, original benchmark stats, and unambiguous entity definitions.',
    leadImpact:
      'Visitors arriving from ChatGPT and Perplexity citations convert 2.8x higher because the AI has already pre-qualified your product.',
    sections: [
      {
        heading: 'Why Traditional Rankings Alone Are No Longer Enough',
        body: [
          'For two decades, winning organic growth meant ranking on page one of Google and competing for click-through rate. Today, software buyers, founders, and enterprise teams ask complete multi-constraint questions directly inside ChatGPT Search, Perplexity, Claude, and Google AI Overviews.',
          'Instead of scanning ten links, buyers read one synthesized recommendation that names two or three tools, summarizes pros and cons, and links directly to the product pages it trusts most.',
        ],
        bullets: [
          'AI engines compress discovery and vendor comparison into a single prompt.',
          'Position #5 on a traditional SERP often receives zero visibility in a synthesized answer.',
          'Answer Engine Optimization (AEO) aligns your page structure with how retrieval-augmented generation (RAG) systems extract facts.',
        ],
      },
      {
        heading: 'How Answer Engines Decide Which Brand to Cite',
        body: [
          'Modern LLM search pipelines retrieve candidate pages, chunk them semantically, and score each passage for factual clarity, entity consistency, and corroboration across third-party sources.',
          'Vague marketing copy fails retrieval scoring. Pages that open sections with crisp 40–60 word direct answers, concrete metrics, and explicit comparisons get extracted verbatim.',
        ],
        callout: {
          label: 'Clearflow Audit Rule',
          text: 'Every high-intent commercial page should directly answer "Who is it for?", "How does it compare?", and "What measurable outcome does it deliver?" in plain HTML.',
        },
      },
      {
        heading: 'How AEO Turns Citations Into High-Intent Leads',
        body: [
          'Traffic from answer engines looks smaller on a raw session graph, yet consistently outperforms broad blog traffic in demo signups and free audits.',
          'When an AI assistant recommends your platform as the best fit for a specific workflow, the user clicks through with high purchase intent. Pairing cited comparison pages with a frictionless interactive CTA—like an instant website audit—turns AI visibility directly into pipeline.',
        ],
      },
    ],
  },
  {
    slug: 'chatgpt-search-geo-optimization-playbook',
    title: 'GEO & ChatGPT Search Optimization: A Practical Playbook for AI Search Visibility',
    subtitle:
      'Step-by-step Generative Engine Optimization tactics to improve opportunities for brand discovery across ChatGPT Search, Perplexity, and Gemini.',
    category: 'AEO & GEO',
    image: '/blog/geo-chatgpt.jpg',
    readTime: '7 min read',
    publishedAt: 'Nov 20, 2026',
    author: {
      name: 'Marcus Chen',
      role: 'Principal AI Search Architect',
    },
    whyItMatters:
      'Generative Engine Optimization (GEO) ensures LLMs understand your category, pricing, differentiators, and use cases without hallucinating.',
    howToApply:
      'Ensure crawler access (OAI-SearchBot, PerplexityBot), publish clean comparison matrices, add structured FAQ blocks, and keep brand claims consistent.',
    leadImpact:
      'Captures commercial prompts like "best AEO audit tool for SaaS" right when buyers are selecting tools to trial.',
    sections: [
      {
        heading: 'What Is Generative Engine Optimization (GEO)?',
        body: [
          'While SEO focuses on ranking web documents for keyword queries, GEO focuses on shaping the source material generative models synthesize into answers. Both share technical foundations, yet GEO prioritizes semantic completeness and entity authority.',
          'If your product documentation, pricing, and integration capabilities are locked behind vague hero slogans or heavy client-side scripts, generative crawlers skip over your strongest proof points.',
        ],
      },
      {
        heading: '4 High-Leverage GEO Changes You Can Ship This Week',
        body: [
          'You do not need to rewrite your entire website to see measurable lifts in ChatGPT Search and Perplexity citations. Start with your highest-converting revenue pages:',
        ],
        bullets: [
          'Verify robots.txt permits OAI-SearchBot, PerplexityBot, and Google-Extended alongside Googlebot.',
          'Replace marketing fluff headers with clear category statements ("SiteUp is an automated SEO + AEO auditing platform for SaaS teams").',
          'Add HTML comparison tables that explicitly contrast capabilities, deployment speed, and target team size.',
          'Embed verifiable first-party numbers—audit speed, check counts, and concrete case metrics—since LLMs heavily favor quantifiable claims.',
        ],
      },
      {
        heading: 'Measuring AI Visibility Continuously',
        body: [
          'Because LLM outputs evolve as web indexes refresh, treating GEO as a one-time checklist leaves gaps. Running recurring AEO + SEO audits lets your team spot unanswered commercial questions and ship targeted content patches before competitors claim the citation.',
        ],
      },
    ],
  },
  {
    slug: 'technical-seo-for-google-and-ai-crawlers',
    title: 'Technical SEO Foundations: Making Your Site Effortless for Googlebot and AI Bots',
    subtitle:
      'Broken canonicals, slow server responses, missing JSON-LD, and JavaScript rendering traps silently block both search crawlers and LLM retrieval.',
    category: 'SEO',
    image: '/blog/technical-seo.jpg',
    readTime: '5 min read',
    publishedAt: 'Nov 16, 2026',
    author: {
      name: 'Priya Nair',
      role: 'Staff Technical SEO Lead',
    },
    whyItMatters:
      'Neither traditional search engines nor AI answer crawlers can index or cite pages they cannot efficiently crawl, render, and parse.',
    howToApply:
      'Audit HTTP status codes, enforce self-referencing canonicals, validate JSON-LD Organization/Product/FAQ schemas, and server-render core content.',
    leadImpact:
      'Fixing indexation and metadata hygiene unlocks improved organic search visibility across existing commercial landing pages without writing a single new post.',
    sections: [
      {
        heading: 'Why Technical SEO Is the Backbone of AI Visibility Too',
        body: [
          'Many teams treat AEO and technical SEO as separate silos. In reality, AI search crawlers rely heavily on clean semantic HTML, fast server response times, XML sitemaps, and structured JSON-LD metadata—often even more strictly than Googlebot because many LLM fetchers do not wait for slow client-side JavaScript hydration.',
        ],
      },
      {
        heading: 'The 5 Technical Failures We See in 80% of Audits',
        body: [
          'Across thousands of automated site crawls, the same technical bottlenecks repeatedly suppress both organic rankings and AI citations:',
        ],
        bullets: [
          'Orphaned money pages missing from XML sitemaps and internal navigation.',
          'Conflicting canonical URLs splitting authority across www, trailing-slash, or query-param variants.',
          'Missing or broken JSON-LD structured data (Product, FAQPage, Article, Organization).',
          'Multiple competing H1 tags or skipped heading hierarchies that confuse passage chunking.',
          'Slow Time to First Byte (TTFB) causing crawler timeouts during deep site indexing.',
        ],
        callout: {
          label: 'Pro Tip',
          text: 'View your page source with JavaScript disabled. Everything critical for SEO and AI citations—headings, tables, FAQs, and pricing—should already be present in the raw HTML.',
        },
      },
      {
        heading: 'Turning Technical Cleanliness Into Compounding Growth',
        body: [
          'Once technical friction is removed, every piece of content you publish gets indexed faster, retains stronger internal link equity, and feeds clean structured facts directly into search engines.',
        ],
      },
    ],
  },
  {
    slug: 'how-seo-and-aeo-generate-qualified-leads',
    title: 'How SEO + AEO Together Generate Compounding, High-Intent B2B Leads',
    subtitle:
      'Stop chasing vanity traffic. Here is the exact funnel blueprint for converting Google rankings and AI search citations into product signups.',
    category: 'Lead Generation',
    image: '/blog/lead-gen.jpg',
    readTime: '6 min read',
    publishedAt: 'Nov 10, 2026',
    author: {
      name: 'Alex Morgan',
      role: 'Growth & Product Marketing',
    },
    whyItMatters:
      '10,000 top-of-funnel visitors who never convert cost money; 500 buyers searching high-intent solutions generate predictable pipeline every month.',
    howToApply:
      'Map commercial & comparison intent clusters, publish educational teardowns backed by your own product data, and place a diagnostic CTA inside every solution.',
    leadImpact:
      'Turns educational SEO/AEO content into an automated lead engine with zero paid ad spend.',
    sections: [
      {
        heading: 'Why Content Without Commercial Intent Fails to Convert',
        body: [
          'Publishing generic glossary posts ("What is SEO?") brings fleeting traffic with almost zero purchase intent. Meanwhile, modern buyers search specific problem-and-solution queries: "how to check if ChatGPT cites my website" or "technical SEO + AEO audit tool for SaaS".',
          'When your blog combines technical SEO depth with Answer Engine Optimization, your product naturally becomes the obvious tool to execute the solution.',
        ],
      },
      {
        heading: 'The 3-Part SEO + AEO Lead Generation Formula',
        body: [
          'High-performing product blogs follow a repeatable structure that serves both algorithms and human buyers:',
        ],
        bullets: [
          'Why: Quantify the cost of inaction (lost search share, invisible brand in AI recommendations, leaking organic pipeline).',
          'How: Give readers an actionable, transparent blueprint—including real checklists and technical benchmarks—to earn trust and AI citations.',
          'Product Bridge: Offer an immediate next step where the reader can test their own domain in under 5 minutes instead of doing everything manually.',
        ],
        callout: {
          label: 'Lead Conversion Engine',
          text: 'Educational articles that include an interactive "Run a Free Audit on Your Domain" CTA convert up to 3x better than static newsletter popups.',
        },
      },
      {
        heading: 'Compounding Returns Over Paid Acquisition',
        body: [
          'Paid search costs rise every quarter, and ads stop generating leads the moment budgets pause. Every well-structured SEO + AEO guide compounds month over month—earning Google rankings, attracting backlinks, and cementing your brand inside AI answer engines simultaneously.',
        ],
      },
    ],
  },
];

export const BLOG_PILLARS = [
  {
    category: 'SEO' as BlogCategory,
    badge: 'Technical & On-Page',
    title: 'SEO Foundations',
    description:
      'Why technical hygiene, crawlability, heading structure, and structured metadata improve organic search visibility.',
    leadAngle: 'Captures steady high-intent search demand without rising ad costs.',
  },
  {
    category: 'AEO & GEO' as BlogCategory,
    badge: 'AI Search & Citations',
    title: 'AEO & ChatGPT Search',
    description:
      'How Answer Engine Optimization & GEO get your brand cited inside ChatGPT, Perplexity, Claude, and AI Overviews.',
    leadAngle: 'Improves opportunities for brand discovery inside AI answers.',
  },
  {
    category: 'Lead Generation' as BlogCategory,
    badge: 'Pipeline & Conversion',
    title: 'How We Get Leads',
    description:
      'Turn educational articles, comparison guides, and live product diagnostics into qualified signups and demos.',
    leadAngle: 'Converts both organic searchers and AI referrals into free audits.',
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
