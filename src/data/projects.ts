export type ProjectCategory =
  | "Web Applications"
  | "Mobile Applications"
  | "SaaS Platforms"
  | "E-commerce"
  | "Gaming & Esports"
  | "AI & Automation"
  | "Internal Tools";

export type ProjectPreviewStyle =
  | "edtech-commerce"
  | "esports-platform"
  | "ai-video-studio"
  | "analytics-radar"
  | "corporate-architecture"
  | "game-tracker"
  | "affiliate-clipper"
  | "mobile-social"
  | "batch-media-tool"
  | "livestream-interactive";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  featured: boolean;
  status: "Live" | "In Production" | "Active Utility";
  year: string;
  client?: string;
  liveUrl?: string;
  shortSummary: string;
  overview: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  processSteps: {
    phase: string;
    detail: string;
  }[];
  outcome: {
    summary: string;
    placeholderMetrics: string[];
  };
  previewStyle: ProjectPreviewStyle;
  accentColor: "blue" | "orange";
  galleryCaptions: string[];
}

export const projectCategories: ProjectCategory[] = [
  "Web Applications",
  "Mobile Applications",
  "SaaS Platforms",
  "E-commerce",
  "Gaming & Esports",
  "AI & Automation",
  "Internal Tools",
];

export const projects: Project[] = [
  {
    slug: "polycards",
    title: "Polycards",
    category: "E-commerce",
    featured: true,
    status: "Live",
    year: "2025",
    liveUrl: "https://polycards.vn/",
    shortSummary:
      "Interactive foreign language learning flashcard platform and e-commerce storefront designed for children aged 3–8.",
    overview:
      "Polycards combines physical tactile flashcards with an accessible digital commerce experience, helping parents discover structured early-childhood language learning kits.",
    challenge:
      "Early-childhood education products require clear age-appropriate categorization, parent-friendly product storytelling, and a frictionless checkout flow across mobile devices.",
    solution:
      "KISON SOFTWARE engineered a fast, conversion-focused storefront with clear curriculum breakdowns, visual product previews, and streamlined order management.",
    keyFeatures: [
      "Age-segmented catalog tailored for children aged 3 to 8",
      "Clean product detail pages highlighting learning methodology",
      "Responsive mobile-first shopping cart and checkout flow",
      "Order tracking and content management architecture",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    processSteps: [
      { phase: "Discover", detail: "Mapped parent purchasing journeys and early-learning product presentation needs." },
      { phase: "Design", detail: "Crafted a clear, trustworthy editorial layout balancing playful clarity with fast navigation." },
      { phase: "Develop", detail: "Built modular catalog, cart state, and SEO-ready product routes." },
      { phase: "Launch", detail: "Deployed production storefront with performance and Core Web Vitals optimization." },
    ],
    outcome: {
      summary:
        "Delivered a production e-commerce presence at polycards.vn with structured product presentation and responsive mobile purchasing.",
      placeholderMetrics: [
        "[Placeholder: Monthly order volume or conversion rate to be added]",
        "[Placeholder: Customer retention / repeat purchase data to be added]",
      ],
    },
    previewStyle: "edtech-commerce",
    accentColor: "orange",
    galleryCaptions: [
      "Storefront Hero & Age-Group Navigation",
      "Flashcard Kit Detail & Curriculum Breakdown",
      "Mobile Checkout Experience",
    ],
  },
  {
    slug: "leorank-gg",
    title: "LEORANK GG",
    category: "Gaming & Esports",
    featured: true,
    status: "Live",
    year: "2025",
    liveUrl: "https://www.leorankgg.vn/",
    shortSummary:
      "Multi-game rank boosting and competitive gaming services platform with dynamic order configuration and live progress tracking.",
    overview:
      "LEORANK GG is a multi-title esports service platform built to connect competitive players with verified boosters through transparent pricing and structured order workflows.",
    challenge:
      "Supporting multiple game titles requires flexible rank-tier calculators, real-time order status updates, and high-trust UI clarity for players.",
    solution:
      "We architected a modular multi-game service engine featuring interactive rank selectors, automated price calculation, and dedicated order tracking.",
    keyFeatures: [
      "Multi-game catalog with customizable rank and division selectors",
      "Real-time pricing calculator based on tier distance and add-ons",
      "Order lifecycle dashboard for customers and service operators",
      "High-contrast gaming UI engineered for speed and clarity",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "PostgreSQL"],
    processSteps: [
      { phase: "Strategize", detail: "Defined unified data schema supporting diverse game ranking systems." },
      { phase: "Design", detail: "Designed an intuitive rank-configurator interface minimizing selection friction." },
      { phase: "Develop", detail: "Implemented dynamic pricing rules, order queues, and role-based dashboards." },
      { phase: "Improve", detail: "Optimized page transitions and mobile responsiveness for on-the-go tracking." },
    ],
    outcome: {
      summary:
        "Launched a unified multi-game platform at leorankgg.vn capable of onboarding new game titles via configuration.",
      placeholderMetrics: [
        "[Placeholder: Completed orders or active game titles count to be added]",
        "[Placeholder: Average order turnaround time to be added]",
      ],
    },
    previewStyle: "esports-platform",
    accentColor: "blue",
    galleryCaptions: [
      "Multi-Game Service Selector",
      "Interactive Rank & Tier Calculator",
      "Live Order Progress Workspace",
    ],
  },
  {
    slug: "eigu-platform",
    title: "EIGU Platform",
    category: "AI & Automation",
    featured: true,
    status: "Live",
    year: "2025",
    liveUrl: "https://eigu.site/",
    shortSummary:
      "AI-powered video generation platform enabling creators and teams to produce structured video content from prompts and scripts.",
    overview:
      "EIGU Platform streamlines video production by orchestrating AI script generation, voice synthesis, visual asset assembly, and automated rendering in one web workspace.",
    challenge:
      "AI video generation involves long-running asynchronous jobs, multi-step media pipelines, and clear progress feedback so users never feel stuck.",
    solution:
      "KISON SOFTWARE built an asynchronous job-queue architecture paired with a clean studio interface for managing prompts, scenes, and rendered exports.",
    keyFeatures: [
      "Prompt-to-video workflow with scene-by-scene preview",
      "Asynchronous render queue with real-time job status updates",
      "Modular media pipeline integrating generative AI models",
      "Asset library and export management",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "AI Pipelines", "Cloud Storage"],
    processSteps: [
      { phase: "Discover", detail: "Identified bottlenecks in manual short-form and explainer video creation." },
      { phase: "Design", detail: "Created a distraction-free studio UI focused on timeline clarity." },
      { phase: "Develop", detail: "Engineered distributed worker queues and media rendering endpoints." },
      { phase: "Launch", detail: "Deployed web studio at eigu.site with scalable worker orchestration." },
    ],
    outcome: {
      summary:
        "Established an end-to-end AI video creation web platform at eigu.site supporting automated media generation workflows.",
      placeholderMetrics: [
        "[Placeholder: Videos generated or average render time to be added]",
        "[Placeholder: Creator adoption metrics to be added]",
      ],
    },
    previewStyle: "ai-video-studio",
    accentColor: "blue",
    galleryCaptions: [
      "AI Prompt & Script Workspace",
      "Scene Assembly & Render Queue",
      "Export & Media Library",
    ],
  },
  {
    slug: "zt-group",
    title: "ZT Group",
    category: "SaaS Platforms",
    featured: true,
    status: "Live",
    year: "2025",
    liveUrl: "http://zt-group.site/",
    shortSummary:
      "Social media intelligence tool for discovering trending niches and high-momentum topics across major social platforms.",
    overview:
      "ZT Group empowers content creators, marketers, and media teams to spot emerging trends early by aggregating and ranking niche signals across social networks.",
    challenge:
      "Social trend data is noisy and fast-moving; surfacing actionable niches requires clean filtering, structured signal scoring, and responsive data tables.",
    solution:
      "We developed a focused SaaS analytics dashboard that organizes cross-platform signals into searchable, filterable niche intelligence.",
    keyFeatures: [
      "Cross-platform trending niche discovery and categorization",
      "Momentum indicators and keyword filtering",
      "Saved niche watchlists for content planning",
      "Fast, keyboard-friendly analytical interface",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Data Aggregation", "Tailwind CSS"],
    processSteps: [
      { phase: "Discover", detail: "Analyzed how social media strategists research emerging content verticals." },
      { phase: "Strategize", detail: "Structured data ingestion and niche scoring criteria." },
      { phase: "Develop", detail: "Built high-density analytical views with instant search and filtering." },
      { phase: "Launch", detail: "Released web application at zt-group.site." },
    ],
    outcome: {
      summary:
        "Delivered a centralized niche research workspace reducing manual trend-hunting across disconnected social feeds.",
      placeholderMetrics: [
        "[Placeholder: Tracked niches or active workspace users to be added]",
        "[Placeholder: Research time saved per campaign to be added]",
      ],
    },
    previewStyle: "analytics-radar",
    accentColor: "orange",
    galleryCaptions: [
      "Trending Niche Discovery Feed",
      "Cross-Platform Signal Comparison",
      "Saved Niche Watchlist",
    ],
  },
  {
    slug: "hatc",
    title: "HATC — Hoang Anh Construction",
    category: "Web Applications",
    featured: false,
    status: "Live",
    year: "2025",
    client: "Hoang Anh Construction Company",
    liveUrl: "https://hatc.com.vn/",
    shortSummary:
      "Corporate and construction portfolio website engineered for Hoang Anh Construction Company to showcase engineering capability and projects.",
    overview:
      "HATC provides Hoang Anh Construction Company with a structured, authoritative digital presence to present civil and industrial construction capabilities to enterprise partners.",
    challenge:
      "Construction firms need a clean, credible corporate presentation that highlights technical capacity, completed works, and direct partner inquiry channels.",
    solution:
      "KISON SOFTWARE designed and built a responsive corporate web platform with structured project showcases, service breakdowns, and SEO optimization.",
    keyFeatures: [
      "Corporate profile and engineering capability showcase",
      "Structured construction project portfolio",
      "Mobile-responsive layout for field and office stakeholders",
      "Direct partner inquiry and contact integration",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "SEO Architecture"],
    processSteps: [
      { phase: "Discover", detail: "Reviewed corporate positioning and B2B partner expectations." },
      { phase: "Design", detail: "Applied structured architectural grid proportions and crisp typography." },
      { phase: "Develop", detail: "Implemented responsive pages with fast asset loading." },
      { phase: "Launch", detail: "Published corporate site at hatc.com.vn." },
    ],
    outcome: {
      summary:
        "Delivered a modern corporate website for Hoang Anh Construction Company at hatc.com.vn.",
      placeholderMetrics: [
        "[Placeholder: Partner inquiries or traffic growth to be added]",
      ],
    },
    previewStyle: "corporate-architecture",
    accentColor: "blue",
    galleryCaptions: [
      "Corporate Homepage & Capability Overview",
      "Construction Portfolio Grid",
      "Partner Contact Interface",
    ],
  },
  {
    slug: "ggd-role-tracker",
    title: "GGD Role Tracker",
    category: "Internal Tools",
    featured: false,
    status: "Active Utility",
    year: "2025",
    shortSummary:
      "Real-time deduction and role-tracking utility built for Goose Goose Duck players to organize match intelligence cleanly.",
    overview:
      "GGD Role Tracker is a lightweight, zero-friction companion utility enabling players to log suspected roles, alliances, and round observations during live Goose Goose Duck matches.",
    challenge:
      "During fast-paced social deduction rounds, players need instant one-click state updates without leaving or cluttering their gameplay flow.",
    solution:
      "We created an ultra-responsive tracker board with color-coded factions, quick-reset rounds, and clean keyboard/mouse ergonomics.",
    keyFeatures: [
      "One-click player role and faction assignment",
      "Quick round notes and elimination status toggles",
      "Instant match reset for back-to-back lobbies",
      "Minimalist dark-mode contrast for low eye strain",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Local State Persistence"],
    processSteps: [
      { phase: "Design", detail: "Minimized click depth to under 2 interactions per player update." },
      { phase: "Develop", detail: "Built deterministic state management with instant local persistence." },
      { phase: "Launch", detail: "Released utility for community gameplay sessions." },
    ],
    outcome: {
      summary:
        "Provided a fast, distraction-free companion tool tailored for competitive Goose Goose Duck lobbies.",
      placeholderMetrics: [
        "[Placeholder: Active player sessions or community feedback to be added]",
      ],
    },
    previewStyle: "game-tracker",
    accentColor: "orange",
    galleryCaptions: [
      "Lobby Player Grid & Role Selector",
      "Faction Deduction Board",
      "Quick Match Reset Controls",
    ],
  },
  {
    slug: "ai-campaign-clipper",
    title: "AI Campaign Clipper",
    category: "AI & Automation",
    featured: false,
    status: "In Production",
    year: "2025",
    shortSummary:
      "Automated AI video generation tool tailored for affiliate marketing campaigns, transforming product briefs into ready-to-publish clips.",
    overview:
      "AI Campaign Clipper helps affiliate marketers scale creative testing by automatically generating campaign-aligned short videos from product URLs, hooks, and promotional angles.",
    challenge:
      "Affiliate teams need high creative velocity to test multiple hooks and product angles without multiplying manual video editing hours.",
    solution:
      "KISON SOFTWARE engineered an automated campaign-to-clip pipeline combining hook generation, dynamic captions, and batch video assembly.",
    keyFeatures: [
      "Campaign brief ingestion and AI hook variation generator",
      "Automated vertical video formatting for short-form channels",
      "Dynamic caption styling and product callout overlays",
      "Batch export workflow for A/B creative testing",
    ],
    technologies: ["Next.js", "TypeScript", "Python", "FFmpeg", "Generative AI"],
    processSteps: [
      { phase: "Discover", detail: "Studied affiliate creative workflows and hook testing cadences." },
      { phase: "Develop", detail: "Integrated LLM script variations with automated FFmpeg rendering." },
      { phase: "Launch", detail: "Deployed internal and partner production pipeline." },
    ],
    outcome: {
      summary:
        "Streamlined affiliate video creative production from manual editing into a repeatable automated workflow.",
      placeholderMetrics: [
        "[Placeholder: Clips generated per campaign or production speedup to be added]",
      ],
    },
    previewStyle: "affiliate-clipper",
    accentColor: "blue",
    galleryCaptions: [
      "Campaign Brief & Hook Generator",
      "Automated Vertical Clip Preview",
      "Batch Export Queue",
    ],
  },
  {
    slug: "meyu",
    title: "Meyu",
    category: "Mobile Applications",
    featured: false,
    status: "In Production",
    year: "2025",
    shortSummary:
      "Emotion-first dating mobile application designed around mood resonance, authentic expression, and meaningful connections.",
    overview:
      "Meyu reimagines mobile dating by prioritizing emotional state, daily mood check-ins, and expressive prompts over superficial swipe fatigue.",
    challenge:
      "Building an emotionally resonant mobile experience requires fluid micro-interactions, real-time messaging reliability, and thoughtful privacy controls.",
    solution:
      "We designed a refined mobile application architecture featuring mood-based matching signals, real-time chat, and a calm, intentional visual language.",
    keyFeatures: [
      "Emotion & mood-based matching signals",
      "Real-time chat with expressive prompts",
      "Thoughtful profile storytelling beyond static photos",
      "Smooth native-feel transitions and push notifications",
    ],
    technologies: ["React Native", "TypeScript", "Node.js", "WebSockets", "PostgreSQL"],
    processSteps: [
      { phase: "Discover", detail: "Explored user fatigue in conventional swipe-based dating apps." },
      { phase: "Design", detail: "Crafted warm, human-centric mobile UI with clear emotional cues." },
      { phase: "Develop", detail: "Built cross-platform mobile client and real-time messaging backend." },
    ],
    outcome: {
      summary:
        "Architected and built a cross-platform mobile dating experience centered on emotional compatibility.",
      placeholderMetrics: [
        "[Placeholder: Beta user engagement or match quality metrics to be added]",
      ],
    },
    previewStyle: "mobile-social",
    accentColor: "orange",
    galleryCaptions: [
      "Daily Mood Check-In Flow",
      "Emotion-Driven Match Discovery",
      "Real-Time Conversation Interface",
    ],
  },
  {
    slug: "social-batch-video-downloader",
    title: "Social Batch Video Downloader",
    category: "Internal Tools",
    featured: false,
    status: "Active Utility",
    year: "2025",
    shortSummary:
      "High-throughput batch media retrieval software supporting multi-platform social video extraction and organized archiving.",
    overview:
      "Built for media researchers, creative teams, and content archivists, this tool automates bulk video downloading across major social networks with clean metadata naming.",
    challenge:
      "Manually saving reference videos across platforms is repetitive, error-prone, and lacks consistent file organization.",
    solution:
      "We engineered a concurrent queue processor that validates URLs, resolves optimal video streams, and organizes downloads into structured folders.",
    keyFeatures: [
      "Batch URL queue processing across major social platforms",
      "Concurrent download worker pool with retry handling",
      "Automatic file naming and folder organization",
      "Clean progress monitoring and error reporting",
    ],
    technologies: ["TypeScript", "Node.js", "Python", "Queue Processing", "Desktop/CLI"],
    processSteps: [
      { phase: "Strategize", detail: "Designed resilient extractor adapters and concurrent queue limits." },
      { phase: "Develop", detail: "Implemented retry logic, progress streaming, and clean output indexing." },
    ],
    outcome: {
      summary:
        "Eliminated manual single-video downloading for content and creative research workflows.",
      placeholderMetrics: [
        "[Placeholder: Supported platforms or batch throughput metrics to be added]",
      ],
    },
    previewStyle: "batch-media-tool",
    accentColor: "blue",
    galleryCaptions: [
      "Batch URL Queue Manager",
      "Concurrent Download Progress",
      "Structured Media Output Index",
    ],
  },
  {
    slug: "tiktok-live-interactive-games",
    title: "TikTok Live Interactive Games",
    category: "Gaming & Esports",
    featured: false,
    status: "In Production",
    year: "2025",
    shortSummary:
      "Real-time interactive livestream gaming software connecting TikTok Live viewer gifts and comments directly to live game events.",
    overview:
      "This software suite powers interactive TikTok livestreams by translating viewer gifts, likes, and chat triggers into instant, visually engaging on-screen gameplay actions.",
    challenge:
      "Livestream interactivity demands ultra-low-latency event ingestion so viewer gifts trigger game mechanics immediately without frame drops.",
    solution:
      "KISON SOFTWARE built a real-time WebSocket event bridge paired with modular game overlays that respond deterministically to live stream events.",
    keyFeatures: [
      "Real-time TikTok Live gift and comment event ingestion",
      "Multiple interactive mini-game modes for stream engagement",
      "Low-latency overlay rendering for OBS and streaming setups",
      "Configurable gift-to-action mapping per creator",
    ],
    technologies: ["TypeScript", "WebSockets", "Node.js", "Canvas / WebGL", "Real-Time Events"],
    processSteps: [
      { phase: "Discover", detail: "Analyzed creator monetization and viewer retention mechanics on TikTok Live." },
      { phase: "Develop", detail: "Built real-time event pipeline and modular interactive game engines." },
      { phase: "Improve", detail: "Tuned event throttling and overlay frame pacing for smooth broadcasts." },
    ],
    outcome: {
      summary:
        "Enabled creators to run interactive, gift-driven livestream games with real-time audience participation.",
      placeholderMetrics: [
        "[Placeholder: Concurrent stream capacity or creator adoption metrics to be added]",
      ],
    },
    previewStyle: "livestream-interactive",
    accentColor: "orange",
    galleryCaptions: [
      "Real-Time Gift Event Bridge",
      "Interactive Stream Overlay Canvas",
      "Creator Trigger Configuration",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const current = getProjectBySlug(currentSlug);
  if (!current) return projects.slice(0, limit);

  const sameCategory = projects.filter(
    (p) => p.slug !== currentSlug && p.category === current.category
  );
  const others = projects.filter(
    (p) => p.slug !== currentSlug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
