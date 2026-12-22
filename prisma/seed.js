const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const SEED_CATEGORIES = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    description:
      "Prompt engineering, practical LLM workflows, AI research tools, and generative content systems.",
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80&auto=format&fit=crop",
    badge: "Popular Track",
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    description:
      "Content calendars, short-form storytelling, audience growth frameworks, and platform analytics.",
    thumbnail:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&q=80&auto=format&fit=crop",
    badge: "Creator Track",
  },
  {
    slug: "seo",
    name: "SEO",
    description:
      "Keyword research, on-page structure, technical fundamentals, and sustainable organic traffic strategies.",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop",
    badge: "Organic Growth",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    description:
      "Funnels, landing page copywriting, paid acquisition fundamentals, email flows, and conversion tracking.",
    thumbnail:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80&auto=format&fit=crop",
    badge: "Core Skill",
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    description:
      "No-code automations, webhook pipelines, AI agent patterns, and time-saving operational workflows.",
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format&fit=crop",
    badge: "High Leverage",
  },
  {
    slug: "business-entrepreneurship",
    name: "Business & Entrepreneurship",
    description:
      "Offer design, market validation, pricing strategy, digital product positioning, and solo operations.",
    thumbnail:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80&auto=format&fit=crop",
    badge: "Strategy",
  },
  {
    slug: "website-development",
    name: "Website Development",
    description:
      "Modern responsive layouts, frontend fundamentals, deployment workflows, and performance essentials.",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format&fit=crop",
    badge: "Technical",
  },
  {
    slug: "freelancing",
    name: "Freelancing",
    description:
      "Positioning services, portfolio presentation, client discovery calls, scoping, and project delivery.",
    thumbnail:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop",
    badge: "Career",
  },
  // Additional Digiminds full catalog categories
  { slug: "ai-in-advertising-2027", name: "AI in Advertising 2027", description: "Next-generation AI targeting, creative testing, and campaign optimization strategies.", badge: "AI & Automation" },
  { slug: "business-automation", name: "Business Automation", description: "Streamline repetitive tasks, CRM updates, and workflows with smart automation.", badge: "AI & Automation" },
  { slug: "ai-driven-ad-creatives", name: "AI-Driven Ad Creatives", description: "Generate, iterate, and test high-converting ad concepts faster using AI tools.", badge: "AI & Automation" },
  { slug: "advertorials", name: "Advertorials", description: "Pre-sell storytelling pages that warm up cold traffic before the core offer.", badge: "Creative & Conversion" },
  { slug: "irresistible-offers", name: "Irresistible Offers", description: "Packaging, positioning, pricing tiers, and risk reversal that boost conversions.", badge: "Creative & Conversion" },
  { slug: "linkedin-ads-organic", name: "LinkedIn Ads & Organic", description: "B2B lead gen campaigns, decision-maker targeting, and thought-leadership growth.", badge: "Paid Advertising" },
  { slug: "buyer-psychology", name: "Buyer Psychology", description: "Decision triggers, trust cues, and behavioral principles behind customer purchases.", badge: "Creative & Conversion" },
  { slug: "retention", name: "Retention", description: "Post-purchase experiences, win-back flows, loyalty programs, and LTV growth.", badge: "Business & E-commerce" },
  { slug: "b2b", name: "B2B", description: "Longer sales cycles, account-based outreach, positioning, and enterprise trust.", badge: "Business & E-commerce" },
  { slug: "social-media-influencer-marketing", name: "Social Media & Influencer Marketing", description: "Creator partnerships, campaign briefs, UGC pipelines, and organic community growth.", badge: "Growth & Content" },
  { slug: "chatgpt-midjourney-masterclasses", name: "ChatGPT & Midjourney Masterclasses", description: "Practical prompting frameworks for copywriting, research, and visual creation.", badge: "AI & Automation" },
  { slug: "tiktok-ads", name: "TikTok Ads", description: "Native short-form creative hooks, Spark Ads, and rapid testing on TikTok.", badge: "Paid Advertising" },
  { slug: "media-buying", name: "Media Buying", description: "Budget pacing, bidding frameworks, ROAS control, and cross-channel allocation.", badge: "Paid Advertising" },
  { slug: "ad-creatives", name: "Ad Creatives", description: "Scroll-stopping static, UGC, and video frameworks engineered to drive clicks.", badge: "Creative & Conversion" },
  { slug: "landing-pages", name: "Landing Pages", description: "Clear layout hierarchy, social proof placement, and speed-focused page structure.", badge: "Creative & Conversion" },
  { slug: "copywriting", name: "Copywriting", description: "Persuasive headlines, direct-response frameworks, and crisp messaging for any channel.", badge: "Creative & Conversion" },
  { slug: "the-future-of-advertising", name: "The Future of Advertising", description: "Emerging ad formats, privacy-first attribution, and upcoming platform shifts.", badge: "AI & Automation" },
  { slug: "native-ads", name: "Native Ads", description: "Scaling discovery feeds and editorial placements profitably across open web networks.", badge: "Paid Advertising" },
  { slug: "lazy-marketer", name: "Lazy Marketer", description: "High-leverage shortcuts, templates, and simple systems that cut busywork.", badge: "Trending & Playbooks" },
  { slug: "business-operation", name: "Business Operation", description: "SOPs, team delegation, KPI dashboards, and lean operational systems.", badge: "Business & E-commerce" },
  { slug: "podcasting", name: "Podcasting", description: "Planning, recording, repurposing clips, and growing authority through audio/video shows.", badge: "Growth & Content" },
  { slug: "amazon-selling", name: "Amazon Selling", description: "Listing optimization, keyword ranking, PPC fundamentals, and inventory planning.", badge: "Business & E-commerce" },
  { slug: "growth-marketing", name: "Growth Marketing", description: "Full-funnel experimentation loops, activation milestones, and scalable acquisition.", badge: "Growth & Content" },
  { slug: "affiliate-marketing", name: "Affiliate Marketing", description: "Traffic pairing, ethical promotion strategies, and recurring commission systems.", badge: "Business & E-commerce" },
  { slug: "ecommerce", name: "E-commerce", description: "Storefront merchandising, AOV optimization, and repeatable online retail growth.", badge: "Business & E-commerce" },
  { slug: "conversion-optimization", name: "Conversion Optimization", description: "A/B testing hypotheses, funnel drop-off diagnostics, and checkout friction fixes.", badge: "Creative & Conversion" },
  { slug: "advertising-agencies", name: "Advertising Agencies", description: "Client onboarding, service fulfillment, reporting clarity, and agency growth.", badge: "Business & E-commerce" },
  { slug: "metaverse-web3", name: "The Metaverse & Web3.0", description: "Exploring immersive brand experiences, digital communities, and Web3 fundamentals.", badge: "AI & Automation" },
  { slug: "lead-generation", name: "Lead Generation", description: "Lead magnets, capture flows, qualification funnels, and predictable pipeline building.", badge: "Growth & Content" },
  { slug: "email-sms-marketing", name: "Email & SMS Marketing", description: "Automated welcome flows, segmentation, campaign calendars, and deliverability basics.", badge: "Growth & Content" },
  { slug: "google-ads-youtube", name: "Google Ads & YouTube", description: "Search intent bidding, Performance Max basics, and high-retention YouTube ads.", badge: "Paid Advertising" },
  { slug: "brand-building", name: "Brand Building", description: "Positioning, visual identity, storytelling, and long-term customer affinity.", badge: "Growth & Content" },
  { slug: "content-marketing", name: "Content Marketing", description: "Building educational engines that attract, nurture, and convert audiences organically.", badge: "Growth & Content" },
  { slug: "facebook-ads", name: "Facebook Ads", description: "Campaign structure, audience targeting, scaling budgets, and Meta creative testing.", badge: "Paid Advertising" },
  { slug: "trending-masterclasses", name: "Trending Masterclasses", description: "Timely deep dives into current marketing shifts, tools, and breakout strategies.", badge: "Trending & Playbooks" },
];

const SEED_VIDEOS = [
  {
    categorySlug: "artificial-intelligence",
    title: "Structured Prompt Engineering From Scratch",
    description:
      "Learn role framing, constraints, and multi-step prompting patterns for consistent, high-quality AI outputs.",
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_ai_001",
    duration: "14:20",
    level: "Beginner",
    sortOrder: 1,
  },
  {
    categorySlug: "artificial-intelligence",
    title: "Building Your Daily AI Research Assistant",
    description:
      "Turn raw articles, notes, and PDFs into structured summaries, briefs, and action checklists in minutes.",
    thumbnail:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_ai_002",
    duration: "18:45",
    level: "Intermediate",
    sortOrder: 2,
  },
  {
    categorySlug: "social-media-marketing",
    title: "Writing High-Retention Short-Form Hooks",
    description:
      "Break down opening frames, curiosity loops, and pacing frameworks that stop the scroll without clickbait.",
    thumbnail:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_smm_001",
    duration: "11:35",
    level: "Beginner",
    sortOrder: 1,
  },
  {
    categorySlug: "social-media-marketing",
    title: "30-Day Repeatable Content Pillar System",
    description:
      "Organize educational, proof, and storytelling posts into a calm weekly publishing workflow.",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_smm_002",
    duration: "16:10",
    level: "Beginner",
    sortOrder: 2,
  },
  {
    categorySlug: "seo",
    title: "Finding High-Intent Keywords That Convert",
    description:
      "Skip vanity search volume and cluster buyer-intent queries around real customer problems.",
    thumbnail:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_seo_001",
    duration: "19:05",
    level: "Beginner",
    sortOrder: 1,
  },
  {
    categorySlug: "seo",
    title: "On-Page SEO & Internal Linking Checklist",
    description:
      "Structure headings, meta snippets, schema basics, and contextual links for stronger crawlability.",
    thumbnail:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_seo_002",
    duration: "15:40",
    level: "Intermediate",
    sortOrder: 2,
  },
  {
    categorySlug: "digital-marketing",
    title: "Mapping a Simple Lead-to-Customer Funnel",
    description:
      "Understand awareness, landing page clarity, email follow-ups, and core conversion metrics.",
    thumbnail:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_dm_001",
    duration: "21:15",
    level: "Beginner",
    sortOrder: 1,
  },
  {
    categorySlug: "digital-marketing",
    title: "Landing Page Copywriting That Builds Trust",
    description:
      "Write clear headlines, benefit blocks, and proof sections that guide visitors toward one action.",
    thumbnail:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_dm_002",
    duration: "13:50",
    level: "Intermediate",
    sortOrder: 2,
  },
  {
    categorySlug: "ai-automation",
    title: "Connecting Forms, Sheets & Alerts With Webhooks",
    description:
      "Automate lead routing, instant notifications, and CRM logging without writing complex backend code.",
    thumbnail:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_auto_001",
    duration: "17:25",
    level: "Intermediate",
    sortOrder: 1,
  },
  {
    categorySlug: "business-entrepreneurship",
    title: "Validating a Digital Offer Before You Build",
    description:
      "Test demand using simple landing pages, discovery interviews, and transparent pricing experiments.",
    thumbnail:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_biz_001",
    duration: "16:30",
    level: "Beginner",
    sortOrder: 1,
  },
  {
    categorySlug: "website-development",
    title: "Responsive Grid Layouts & Dark UI Polish",
    description:
      "Combine Tailwind CSS utilities, typography scale, and subtle depth to build SaaS-grade interfaces.",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_web_001",
    duration: "22:10",
    level: "Intermediate",
    sortOrder: 1,
  },
  {
    categorySlug: "freelancing",
    title: "Writing Clear Proposals That Win Projects",
    description:
      "Scope deliverables, set milestone timelines, and communicate pricing confidently with new clients.",
    thumbnail:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80&auto=format&fit=crop",
    secureVideoId: "secure_vid_free_001",
    duration: "12:55",
    level: "Beginner",
    sortOrder: 1,
  },
];

async function main() {
  console.log("Seeding categories...");
  const categoryMap = new Map();

  for (const cat of SEED_CATEGORIES) {
    const record = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        thumbnail: cat.thumbnail,
        badge: cat.badge,
      },
      create: cat,
    });
    categoryMap.set(cat.slug, record.id);
  }

  console.log(`Seeded ${categoryMap.size} categories.`);
  console.log("Seeding videos...");

  for (const video of SEED_VIDEOS) {
    const categoryId = categoryMap.get(video.categorySlug);
    if (!categoryId) continue;

    const existing = await prisma.video.findFirst({
      where: { secureVideoId: video.secureVideoId },
    });

    if (existing) {
      await prisma.video.update({
        where: { id: existing.id },
        data: {
          categoryId,
          title: video.title,
          description: video.description,
          thumbnail: video.thumbnail,
          duration: video.duration,
          level: video.level,
          sortOrder: video.sortOrder,
        },
      });
    } else {
      await prisma.video.create({
        data: {
          categoryId,
          title: video.title,
          description: video.description,
          thumbnail: video.thumbnail,
          secureVideoId: video.secureVideoId,
          duration: video.duration,
          level: video.level,
          sortOrder: video.sortOrder,
        },
      });
    }
  }

  console.log(`Seeded ${SEED_VIDEOS.length} videos.`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
