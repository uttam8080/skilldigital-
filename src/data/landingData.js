export const BRAND = {
  name: "Digiminds",
  tagline: "Digital Knowledge Platform",
  price: "₹699",
  priceNumber: 699,
  supportEmail: "support@digiminds.example",
  copyrightYear: 2026,
};

export const NAV_LINKS = [
  { label: "Explore Videos", href: "#videos" },
  { label: "Categories", href: "#categories" },
  { label: "Benefits", href: "#benefits" },
  { label: "FAQ", href: "#faq" },
];

export const HERO_FLOATING_TAGS = [
  { label: "AI & LLMs", icon: "Sparkles", position: "top-6 -left-4 lg:-left-10", delay: 0, color: "from-violet-500/20 to-indigo-500/10 border-violet-400/30 text-violet-200" },
  { label: "SEO Systems", icon: "Search", position: "top-16 -right-4 lg:-right-8", delay: 0.4, color: "from-cyan-500/20 to-blue-500/10 border-cyan-400/30 text-cyan-200" },
  { label: "Marketing", icon: "TrendingUp", position: "bottom-20 -left-6 lg:-left-12", delay: 0.8, color: "from-blue-500/20 to-cyan-500/10 border-blue-400/30 text-blue-200" },
  { label: "Automation", icon: "Workflow", position: "bottom-12 -right-4 lg:-right-10", delay: 1.1, color: "from-fuchsia-500/20 to-violet-500/10 border-fuchsia-400/30 text-fuchsia-200" },
  { label: "Business", icon: "Briefcase", position: "-bottom-5 left-1/2 -translate-x-1/2", delay: 1.4, color: "from-sky-500/20 to-indigo-500/10 border-sky-400/30 text-sky-200" },
];

// Sample catalog data used for landing page preview before database wiring (Stage 4).
export const CATEGORIES = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description:
      "Prompt engineering, practical LLM workflows, AI research tools, and generative content systems.",
    videoCount: 18,
    icon: "Cpu",
    gradient: "from-violet-600/30 via-indigo-500/20 to-transparent",
    accent: "text-violet-300",
    badge: "Popular Track",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Structuring prompts for reliable outputs",
      "Using AI assistants for research & writing",
      "Building practical image & video workflows",
      "Evaluating AI tools for daily productivity",
    ],
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "Content calendars, short-form storytelling, audience growth frameworks, and platform analytics.",
    videoCount: 15,
    icon: "Share2",
    gradient: "from-fuchsia-600/25 via-purple-500/15 to-transparent",
    accent: "text-fuchsia-300",
    badge: "Creator Track",
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Designing repeatable content pillars",
      "Writing hooks for short-form video",
      "Analyzing retention & engagement metrics",
      "Brand voice across multiple platforms",
    ],
  },
  {
    id: "seo",
    title: "SEO",
    description:
      "Keyword research, on-page structure, technical fundamentals, and sustainable organic traffic strategies.",
    videoCount: 14,
    icon: "Search",
    gradient: "from-cyan-500/25 via-blue-500/15 to-transparent",
    accent: "text-cyan-300",
    badge: "Organic Growth",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Finding high-intent search queries",
      "Optimizing titles, headers & internal links",
      "Core technical SEO checklists",
      "Measuring organic search performance",
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Funnels, landing page copywriting, paid acquisition fundamentals, email flows, and conversion tracking.",
    videoCount: 16,
    icon: "Megaphone",
    gradient: "from-blue-600/25 via-cyan-500/15 to-transparent",
    accent: "text-blue-300",
    badge: "Core Skill",
    image:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Mapping customer acquisition funnels",
      "Structuring high-clarity landing pages",
      "Email onboarding & nurture fundamentals",
      "Understanding attribution & ROAS basics",
    ],
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    description:
      "No-code automations, webhook pipelines, AI agent patterns, and time-saving operational workflows.",
    videoCount: 12,
    icon: "Workflow",
    gradient: "from-indigo-500/30 via-violet-500/15 to-transparent",
    accent: "text-indigo-300",
    badge: "High Leverage",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Connecting apps with triggers & webhooks",
      "Automating lead capture & follow-ups",
      "Designing safe AI agent workflows",
      "Monitoring and error-handling basics",
    ],
  },
  {
    id: "business-entrepreneurship",
    title: "Business & Entrepreneurship",
    description:
      "Offer design, market validation, pricing strategy, digital product positioning, and solo operations.",
    videoCount: 11,
    icon: "Briefcase",
    gradient: "from-sky-500/25 via-blue-600/15 to-transparent",
    accent: "text-sky-300",
    badge: "Strategy",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Validating problems before building",
      "Structuring clear value propositions",
      "Simple financial tracking for founders",
      "Systems for lean execution",
    ],
  },
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Modern responsive layouts, frontend fundamentals, deployment workflows, and performance essentials.",
    videoCount: 17,
    icon: "Code2",
    gradient: "from-emerald-500/20 via-cyan-500/15 to-transparent",
    accent: "text-teal-300",
    badge: "Technical",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Planning clean site architecture",
      "Responsive design & accessibility basics",
      "Deploying modern web applications",
      "Speed, SEO, and analytics integration",
    ],
  },
  {
    id: "freelancing",
    title: "Freelancing",
    description:
      "Positioning services, portfolio presentation, client discovery calls, scoping, and project delivery.",
    videoCount: 10,
    icon: "Laptop",
    gradient: "from-purple-500/25 via-blue-500/15 to-transparent",
    accent: "text-purple-300",
    badge: "Career",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop",
    topics: [
      "Defining a clear service offer",
      "Presenting case studies & proof of work",
      "Writing transparent project proposals",
      "Managing timelines & client communication",
    ],
  },
];

export const BENEFITS = [
  {
    icon: "Layers",
    title: "Multiple Domains in One Library",
    description:
      "Explore AI, marketing, SEO, automation, web development, and freelancing from a single organized dashboard instead of juggling separate purchases.",
  },
  {
    icon: "Target",
    title: "Practical, Actionable Focus",
    description:
      "Every module is structured around clear frameworks and real-world workflows you can apply immediately to projects or client work.",
  },
  {
    icon: "Clock",
    title: "Learn Strictly at Your Pace",
    description:
      "No fixed schedules, deadlines, or expiring cohorts. Revisit any lesson whenever you need a refresher.",
  },
  {
    icon: "CreditCard",
    title: "Simple One-Time Payment",
    description:
      "Pay ₹699 once for access to the included video library. No monthly subscriptions, auto-renewals, or hidden upsells.",
  },
  {
    icon: "Smartphone",
    title: "Seamless Cross-Device Access",
    description:
      "Designed to look sharp and play smoothly across desktop, tablet, and mobile browsers with progress syncing.",
  },
  {
    icon: "RefreshCw",
    title: "Built to Scale Over Time",
    description:
      "The platform architecture supports adding new categories and videos easily. Any future additions depend on the published access policy.",
  },
];

export const PRICING_FEATURES = [
  "Access to all 8 core skill categories included in the library",
  "Practical videos spanning AI, SEO, Marketing, Automation & more",
  "Self-paced playback with personal watch progress tracking",
  "Responsive streaming on desktop, tablet, and mobile devices",
  "Protected account dashboard with search & category filtering",
  "One-time ₹699 payment — zero recurring subscription fees",
];

// Clearly labeled placeholder testimonials for development preview only.
export const SAMPLE_TESTIMONIALS = [
  {
    id: 1,
    name: "Sample Learner A",
    role: "Aspiring Digital Marketer (Placeholder)",
    quote:
      "Having SEO, social media, and automation in one organized workspace made it much easier to map out what to learn next without getting overwhelmed.",
    track: "Digital Marketing & SEO",
  },
  {
    id: 2,
    name: "Sample Learner B",
    role: "Independent Freelancer (Placeholder)",
    quote:
      "The structured layout feels like a modern SaaS product rather than a cluttered course portal. Jumping straight into specific workflows saved me hours.",
    track: "AI Automation & Freelancing",
  },
  {
    id: 3,
    name: "Sample Learner C",
    role: "Solo Builder (Placeholder)",
    quote:
      "A single one-time payment with no recurring billing made it an easy way to explore website development alongside practical AI tools.",
    track: "AI & Website Development",
  },
];

export const FAQ_ITEMS = [
  {
    question: "What is included in the ₹699 package?",
    answer:
      "Your one-time ₹699 purchase unlocks access to the available video library inside Digiminds across the listed categories: Artificial Intelligence, Social Media Marketing, SEO, Digital Marketing, AI Automation, Business & Entrepreneurship, Website Development, and Freelancing.",
  },
  {
    question: "Is this a one-time payment?",
    answer:
      "Yes. There is no recurring monthly or yearly subscription. You pay ₹699 once to access the purchased video library in accordance with our access policy.",
  },
  {
    question: "How do I access the videos?",
    answer:
      "After your Razorpay payment is verified on our backend, access is granted to your authenticated Digiminds account. You can log in anytime to browse categories, search videos, and track your watch progress.",
  },
  {
    question: "Can I watch videos on mobile?",
    answer:
      "Yes. The entire platform and video player are responsive and built to work smoothly on desktop computers, tablets, and mobile browsers.",
  },
  {
    question: "Are new videos added?",
    answer:
      "The platform is built to support adding new categories and videos through the admin dashboard. Whether future additions are included at no extra cost is governed by the offer terms and access policy at the time of purchase.",
  },
  {
    question: "Can I download videos?",
    answer:
      "To protect creator content and keep access secure, videos are streamed through protected, token-authenticated playback inside the dashboard rather than exposed as public downloadable files.",
  },
  {
    question: "How can I contact support?",
    answer:
      "You can reach our support team at support@digiminds.example for any access, billing, or technical questions. (This email is a placeholder during development.)",
  },
];

export const SAMPLE_VIDEOS = [
  {
    id: "vid-ai-2027",
    categoryId: "artificial-intelligence",
    categoryTitle: "AI & Automation",
    title: "AI in Advertising 2027",
    description:
      "Next-generation AI targeting, creative testing, and campaign optimization strategies.",
    duration: "14:20",
    level: "Beginner",
    gradient: "from-violet-600/40 via-indigo-600/25 to-slate-900",
    thumbnail: "/AI%20%26%20Chatbots_%20Build%20Smarter%20Futures.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: "vid-ai-creatives",
    categoryId: "artificial-intelligence",
    categoryTitle: "AI & Automation",
    title: "AI-Driven Ad Creatives",
    description:
      "Generate, iterate, and test high-converting ad concepts faster using modern AI tools.",
    duration: "18:45",
    level: "Intermediate",
    gradient: "from-purple-600/35 via-blue-600/25 to-slate-900",
    thumbnail: "/AI-Powered%20Ad%20Creative%20Studio.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: "vid-fb-ads",
    categoryId: "social-media-marketing",
    categoryTitle: "Paid Advertising",
    title: "Facebook Ads",
    description:
      "Campaign structure, audience targeting, scaling budgets, and Meta creative testing.",
    duration: "16:35",
    level: "Beginner",
    gradient: "from-blue-600/35 via-indigo-600/25 to-slate-900",
    thumbnail: "/Facebook%20Ads_%20Reach%2C%20Engage%2C%20Grow.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  },
  {
    id: "vid-google-yt",
    categoryId: "digital-marketing",
    categoryTitle: "Paid Advertising",
    title: "Google Ads & YouTube",
    description:
      "Search intent bidding, Performance Max basics, and high-retention YouTube video ads.",
    duration: "19:10",
    level: "Intermediate",
    gradient: "from-cyan-600/30 via-blue-600/25 to-slate-900",
    thumbnail: "/Google%20Ads%20%26%20YouTube%20Growth%20Dashboard.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
  },
  {
    id: "vid-seo",
    categoryId: "seo",
    categoryTitle: "Growth & Content",
    title: "SEO",
    description:
      "Keyword clustering, on-page structure, internal linking, and sustainable search traffic.",
    duration: "19:05",
    level: "Beginner",
    gradient: "from-cyan-500/35 via-blue-600/25 to-slate-900",
    thumbnail: "/SEO%20Growth_%20Rank%20Higher%2C%20Get%20More%20Traffic.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  },
  {
    id: "vid-copywriting",
    categoryId: "digital-marketing",
    categoryTitle: "Creative & Conversion",
    title: "Copywriting",
    description:
      "Persuasive headlines, direct-response frameworks, and crisp messaging for any channel.",
    duration: "15:40",
    level: "Intermediate",
    gradient: "from-fuchsia-500/30 via-violet-600/25 to-slate-900",
    thumbnail: "/Google%20Ads%20and%20YouTube%20Growth%20Blueprint.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
  },
  {
    id: "vid-tiktok",
    categoryId: "social-media-marketing",
    categoryTitle: "Paid Advertising",
    title: "TikTok Ads",
    description:
      "Native short-form creative hooks, Spark Ads, and rapid testing systems on TikTok.",
    duration: "14:15",
    level: "Beginner",
    gradient: "from-pink-600/35 via-purple-600/25 to-slate-900",
    thumbnail: "/TikTok%20Ads_%20Create%2C%20Promote%2C%20Grow.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
  },
  {
    id: "vid-email-sms",
    categoryId: "digital-marketing",
    categoryTitle: "Growth & Content",
    title: "Email & SMS Marketing",
    description:
      "Automated welcome flows, segmentation, campaign calendars, and deliverability basics.",
    duration: "13:50",
    level: "Intermediate",
    gradient: "from-sky-500/35 via-indigo-600/25 to-slate-900",
    thumbnail: "/Email%20%26%20SMS%20Marketing%20Banner.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  },
  {
    id: "vid-automation",
    categoryId: "ai-automation",
    categoryTitle: "AI & Automation",
    title: "Business Automation",
    description:
      "Automate lead routing, CRM updates, and operational workflows with smart systems.",
    duration: "17:25",
    level: "Intermediate",
    gradient: "from-indigo-500/40 via-violet-600/25 to-slate-900",
    thumbnail: "/Business%20Automation%20Workflow%20Showcase.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  },
  {
    id: "vid-ecommerce",
    categoryId: "business-entrepreneurship",
    categoryTitle: "Business & E-commerce",
    title: "E-commerce",
    description:
      "Storefront merchandising, AOV optimization, and repeatable online retail growth.",
    duration: "16:30",
    level: "Beginner",
    gradient: "from-emerald-500/35 via-teal-700/25 to-slate-900",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=80&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  },
  {
    id: "vid-landing-pages",
    categoryId: "website-development",
    categoryTitle: "Creative & Conversion",
    title: "Landing Pages",
    description:
      "Clear layout hierarchy, social proof placement, and conversion-focused page design.",
    duration: "22:10",
    level: "Intermediate",
    gradient: "from-emerald-500/30 via-cyan-600/25 to-slate-900",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoy.mp4",
  },
  {
    id: "vid-podcasting",
    categoryId: "freelancing",
    categoryTitle: "Growth & Content",
    title: "Podcasting",
    description:
      "Planning, recording, repurposing clips, and growing authority through audio & video shows.",
    duration: "12:55",
    level: "Beginner",
    gradient: "from-purple-500/35 via-blue-600/25 to-slate-900",
    thumbnail: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=900&q=80&auto=format&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  },
];

export const EXPERT_CARDS = [
  {
    id: "raja-rajamannar",
    name: "Raja Rajamannar",
    role: "Marketing Strategy",
    image: "/raja%20rajamannar.jpg",
    accent: "from-violet-500/40 to-blue-500/20",
  },
  {
    id: "seth-godin",
    name: "Seth Godin",
    role: "Brand & Storytelling",
    image: "/seth%20godin.jpg",
    accent: "from-cyan-500/40 to-blue-500/20",
  },
  {
    id: "eric-siu",
    name: "Eric Siu",
    role: "Digital Marketing & AI",
    image: "/eric%20siu.jpg",
    accent: "from-blue-500/40 to-indigo-500/20",
  },
  {
    id: "kipp-bodnar",
    name: "Kipp Bodnar",
    role: "Growth & Content",
    image: "/kipp%20bodnar.jpg",
    accent: "from-fuchsia-500/35 to-violet-500/20",
  },
  {
    id: "kasim-aslam",
    name: "Kasim Aslam",
    role: "Paid Acquisition",
    image: "/kasim%20aslam.jpg",
    accent: "from-indigo-500/40 to-cyan-500/20",
  },
  {
    id: "ralph-burns",
    name: "Ralph Burns",
    role: "Performance Marketing",
    image: "/Ralph-Burns.jpg",
    accent: "from-sky-500/40 to-violet-500/20",
  },
];

export const COURSE_GROUPS = [
  "AI & Automation",
  "Paid Advertising",
  "Creative & Conversion",
  "Growth & Content",
  "Business & E-commerce",
  "Trending & Playbooks",
];

export const FULL_COURSE_CATALOG = [
  // AI & Automation
  { id: "ai-in-advertising-2027", title: "AI in Advertising 2027", group: "AI & Automation", image: "/AI%20%26%20Chatbots_%20Build%20Smarter%20Futures.png", description: "Next-generation AI targeting, creative testing, and campaign optimization strategies." },
  { id: "business-automation", title: "Business Automation", group: "AI & Automation", image: "/Business%20Automation%20Workflow%20Showcase.png", description: "Streamline repetitive tasks, CRM updates, and workflows with smart automation." },
  { id: "ai-driven-ad-creatives", title: "AI-Driven Ad Creatives", group: "AI & Automation", image: "/AI-Powered%20Ad%20Creative%20Studio.png", description: "Generate, iterate, and test high-converting ad concepts faster using AI tools." },
  { id: "chatgpt-midjourney-masterclasses", title: "ChatGPT & Midjourney Masterclasses", group: "AI & Automation", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=700&q=80&auto=format&fit=crop", description: "Practical prompting frameworks for copywriting, research, and visual creation." },
  { id: "the-future-of-advertising", title: "The Future of Advertising", group: "AI & Automation", image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=700&q=80&auto=format&fit=crop", description: "Emerging ad formats, privacy-first attribution, and upcoming platform shifts." },
  { id: "metaverse-web3", title: "The Metaverse & Web3.0", group: "AI & Automation", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=700&q=80&auto=format&fit=crop", description: "Exploring immersive brand experiences, digital communities, and Web3 fundamentals." },

  // Paid Advertising
  { id: "facebook-ads", title: "Facebook Ads", group: "Paid Advertising", image: "/Facebook%20Ads_%20Reach%2C%20Engage%2C%20Grow.png", description: "Campaign structure, audience targeting, scaling budgets, and Meta creative testing." },
  { id: "google-ads-youtube", title: "Google Ads & YouTube", group: "Paid Advertising", image: "/Google%20Ads%20%26%20YouTube%20Growth%20Dashboard.png", description: "Search intent bidding, Performance Max basics, and high-retention YouTube ads." },
  { id: "tiktok-ads", title: "TikTok Ads", group: "Paid Advertising", image: "/TikTok%20Ads_%20Create%2C%20Promote%2C%20Grow.png", description: "Native short-form creative hooks, Spark Ads, and rapid testing on TikTok." },
  { id: "linkedin-ads-organic", title: "LinkedIn Ads & Organic", group: "Paid Advertising", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80&auto=format&fit=crop", description: "B2B lead gen campaigns, decision-maker targeting, and thought-leadership growth." },
  { id: "native-ads", title: "Native Ads", group: "Paid Advertising", image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=700&q=80&auto=format&fit=crop", description: "Scaling discovery feeds and editorial placements profitably across open web networks." },
  { id: "media-buying", title: "Media Buying", group: "Paid Advertising", image: "/Google%20Ads%20and%20YouTube%20Growth%20Blueprint.png", description: "Budget pacing, bidding frameworks, ROAS control, and cross-channel allocation." },

  // Creative & Conversion
  { id: "ad-creatives", title: "Ad Creatives", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=700&q=80&auto=format&fit=crop", description: "Scroll-stopping static, UGC, and video frameworks engineered to drive clicks." },
  { id: "advertorials", title: "Advertorials", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=700&q=80&auto=format&fit=crop", description: "Pre-sell storytelling pages that warm up cold traffic before the core offer." },
  { id: "landing-pages", title: "Landing Pages", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80&auto=format&fit=crop", description: "Clear layout hierarchy, social proof placement, and speed-focused page structure." },
  { id: "copywriting", title: "Copywriting", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=700&q=80&auto=format&fit=crop", description: "Persuasive headlines, direct-response frameworks, and crisp messaging for any channel." },
  { id: "conversion-optimization", title: "Conversion Optimization", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80&auto=format&fit=crop", description: "A/B testing hypotheses, funnel drop-off diagnostics, and checkout friction fixes." },
  { id: "irresistible-offers", title: "Irresistible Offers", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80&auto=format&fit=crop", description: "Packaging, positioning, pricing tiers, and risk reversal that boost conversions." },
  { id: "buyer-psychology", title: "Buyer Psychology", group: "Creative & Conversion", image: "https://images.unsplash.com/photo-1559526324-593bc073d938?w=700&q=80&auto=format&fit=crop", description: "Decision triggers, trust cues, and behavioral principles behind customer purchases." },

  // Growth & Content
  { id: "content-marketing", title: "Content Marketing", group: "Growth & Content", image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=700&q=80&auto=format&fit=crop", description: "Building educational engines that attract, nurture, and convert audiences organically." },
  { id: "social-media-influencer-marketing", title: "Social Media & Influencer Marketing", group: "Growth & Content", image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=700&q=80&auto=format&fit=crop", description: "Creator partnerships, campaign briefs, UGC pipelines, and organic community growth." },
  { id: "seo", title: "SEO", group: "Growth & Content", image: "/SEO%20Growth_%20Rank%20Higher%2C%20Get%20More%20Traffic.png", description: "Keyword clustering, on-page structure, internal linking, and sustainable search growth." },
  { id: "growth-marketing", title: "Growth Marketing", group: "Growth & Content", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80&auto=format&fit=crop", description: "Full-funnel experimentation loops, activation milestones, and scalable acquisition." },
  { id: "brand-building", title: "Brand Building", group: "Growth & Content", image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=700&q=80&auto=format&fit=crop", description: "Positioning, visual identity, storytelling, and long-term customer affinity." },
  { id: "podcasting", title: "Podcasting", group: "Growth & Content", image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=700&q=80&auto=format&fit=crop", description: "Planning, recording, repurposing clips, and growing authority through audio/video shows." },
  { id: "lead-generation", title: "Lead Generation", group: "Growth & Content", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700&q=80&auto=format&fit=crop", description: "Lead magnets, capture flows, qualification funnels, and predictable pipeline building." },
  { id: "email-sms-marketing", title: "Email & SMS Marketing", group: "Growth & Content", image: "/Email%20%26%20SMS%20Marketing%20Banner.png", description: "Automated welcome flows, segmentation, campaign calendars, and deliverability basics." },

  // Business & E-commerce
  { id: "ecommerce", title: "E-commerce", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700&q=80&auto=format&fit=crop", description: "Storefront merchandising, AOV optimization, and repeatable online retail growth." },
  { id: "amazon-selling", title: "Amazon Selling", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=700&q=80&auto=format&fit=crop", description: "Listing optimization, keyword ranking, PPC fundamentals, and inventory planning." },
  { id: "affiliate-marketing", title: "Affiliate Marketing", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=700&q=80&auto=format&fit=crop", description: "Traffic pairing, ethical promotion strategies, and recurring commission systems." },
  { id: "b2b", title: "B2B", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700&q=80&auto=format&fit=crop", description: "Longer sales cycles, account-based outreach, positioning, and enterprise trust." },
  { id: "business-operation", title: "Business Operation", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80&auto=format&fit=crop", description: "SOPs, team delegation, KPI dashboards, and lean operational systems." },
  { id: "advertising-agencies", title: "Advertising Agencies", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80&auto=format&fit=crop", description: "Client onboarding, service fulfillment, reporting clarity, and agency growth." },
  { id: "retention", title: "Retention", group: "Business & E-commerce", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80&auto=format&fit=crop", description: "Post-purchase experiences, win-back flows, loyalty programs, and LTV growth." },

  // Trending & Playbooks
  { id: "lazy-marketer", title: "Lazy Marketer", group: "Trending & Playbooks", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=80&auto=format&fit=crop", description: "High-leverage shortcuts, templates, and simple systems that cut busywork." },
  { id: "trending-masterclasses", title: "Trending Masterclasses", group: "Trending & Playbooks", image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=700&q=80&auto=format&fit=crop", description: "Timely deep dives into current marketing shifts, tools, and breakout strategies." },
];

export const AI_SUGGESTED_PROMPTS = [
  "I want to learn AI.",
  "How can I start freelancing?",
  "Which category is best for beginners?",
  "What do I get for ₹699?",
];

export function getDemoAIResponse(input) {
  const query = input.toLowerCase();

  if (query.includes("699") || query.includes("price") || query.includes("cost") || query.includes("offer") || query.includes("get")) {
    return "For a one-time payment of ₹699 (no subscription), you unlock access to the available NexaVault video library across 8 core categories — including AI, SEO, Social Media Marketing, Digital Marketing, AI Automation, Business & Entrepreneurship, Website Development, and Freelancing — with cross-device streaming and watch progress tracking. Access is granted after backend-verified Razorpay payment.";
  }

  if (query.includes("freelanc")) {
    return "A great path for freelancing is to pair the **Freelancing** category (positioning offers, portfolios, proposals, client delivery) with one practical delivery skill such as **Website Development**, **SEO**, **AI Automation**, or **Social Media Marketing**.";
  }

  if (query.includes("digital marketing") || query.includes("marketing") || query.includes("seo") || query.includes("earning")) {
    return "You can begin with **Social Media Marketing**, **SEO**, and **Digital Marketing**. Together, these categories help you understand audience growth, search visibility, content systems, and how to promote businesses online.";
  }

  if (query.includes("ai") || query.includes("automation") || query.includes("agent")) {
    return "Start with **Artificial Intelligence** to master prompting and practical LLM workflows, then move into **AI Automation** to connect tools, webhooks, and repeatable agent patterns that save hours of manual work.";
  }

  if (query.includes("beginner") || query.includes("start") || query.includes("best")) {
    return "If you're just starting out, pick a goal first: **Digital Marketing** or **Social Media Marketing** are approachable for creative growth roles, **Artificial Intelligence** boosts productivity in any field, and **Website Development** is ideal if you like building hands-on projects.";
  }

  if (query.includes("web") || query.includes("code") || query.includes("develop")) {
    return "Check out **Website Development** for responsive layouts, frontend fundamentals, deployment, and performance — and consider pairing it with **SEO** so the sites you build can actually get discovered.";
  }

  if (query.includes("business") || query.includes("startup") || query.includes("entrepreneur")) {
    return "Start with **Business & Entrepreneurship** to cover validation, offer design, and lean execution, then layer in **Digital Marketing** and **AI Automation** to attract customers and streamline operations.";
  }

  return "I can help you navigate NexaVault's 8 categories (AI, Social Media Marketing, SEO, Digital Marketing, AI Automation, Business & Entrepreneurship, Website Development, and Freelancing) or explain the ₹699 one-time access offer. Try asking about a skill you'd like to build!";
}
