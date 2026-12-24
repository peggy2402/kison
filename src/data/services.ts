export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  introduction: string;
  businessProblems: string[];
  technicalCapabilities: string[];
  process: string[];
  relatedProjectSlugs: string[];
  iconName:
    | "Globe"
    | "Smartphone"
    | "Code2"
    | "Cpu"
    | "Layers"
    | "Workflow";
}

export const services: ServiceItem[] = [
  {
    id: "web-development",
    number: "01",
    title: "Web Development",
    shortDescription:
      "High-performance corporate websites, web applications, and e-commerce platforms engineered with modern architectures.",
    introduction:
      "We build fast, accessible, and SEO-ready web platforms using Next.js, TypeScript, and modern cloud infrastructure—designed to represent your brand with precision.",
    businessProblems: [
      "Slow, outdated websites that fail to convert visitors or rank in search engines.",
      "Fragmented frontend codebases that are expensive to maintain and scale.",
      "Inconsistent mobile experiences across modern devices.",
    ],
    technicalCapabilities: [
      "Next.js App Router, React, & TypeScript",
      "Server-side rendering, static generation & Core Web Vitals optimization",
      "E-commerce storefronts, payment & order workflows",
      "Structured CMS and data-driven content architectures",
    ],
    process: [
      "Information Architecture & Technical Scoping",
      "UI System & Responsive Prototyping",
      "Modular Frontend & API Engineering",
      "SEO, Performance Audit & Production Launch",
    ],
    relatedProjectSlugs: ["polycards", "hatc", "leorank-gg"],
    iconName: "Globe",
  },
  {
    id: "mobile-application-development",
    number: "02",
    title: "Mobile Application Development",
    shortDescription:
      "Cross-platform and native-feel mobile applications built for reliability, smooth interactions, and everyday usability.",
    introduction:
      "From consumer social products to operational companion apps, we craft mobile experiences with responsive interfaces, real-time sync, and dependable offline/online behavior.",
    businessProblems: [
      "High cost of maintaining separate iOS and Android codebases early on.",
      "Sluggish mobile interfaces that lead to high user drop-off.",
      "Complex real-time messaging or notification requirements.",
    ],
    technicalCapabilities: [
      "React Native & TypeScript cross-platform engineering",
      "Real-time WebSocket communication & push notifications",
      "Smooth gesture-driven UI and micro-interactions",
      "Secure authentication & REST/GraphQL backend integration",
    ],
    process: [
      "User Flow Mapping & Mobile Ergonomics",
      "Interactive Prototype & Design Tokens",
      "Cross-Platform App & Backend Development",
      "Device Testing & Store Readiness",
    ],
    relatedProjectSlugs: ["meyu"],
    iconName: "Smartphone",
  },
  {
    id: "custom-software-development",
    number: "03",
    title: "Custom Software Development",
    shortDescription:
      "Bespoke platforms, internal tools, and real-time software systems tailored to your exact operational workflows.",
    introduction:
      "When off-the-shelf SaaS falls short, KISON SOFTWARE architects custom software—from multi-game service engines to real-time livestream software and internal utilities.",
    businessProblems: [
      "Manual, repetitive workflows slowing down operational teams.",
      "Rigid third-party tools that cannot adapt to unique business logic.",
      "Need for real-time event processing or high-throughput utilities.",
    ],
    technicalCapabilities: [
      "Full-stack SaaS & multi-tenant platform architecture",
      "Real-time event bridges, WebSockets & queue workers",
      "Internal productivity utilities & batch processing tools",
      "Database modeling, API design & role-based access control",
    ],
    process: [
      "Workflow Audit & System Architecture",
      "Data Modeling & Core Engine Implementation",
      "Interface Integration & Edge-Case Hardening",
      "Deployment, Monitoring & Iteration",
    ],
    relatedProjectSlugs: [
      "zt-group",
      "ggd-role-tracker",
      "social-batch-video-downloader",
      "tiktok-live-interactive-games",
    ],
    iconName: "Code2",
  },
  {
    id: "ai-automation-solutions",
    number: "04",
    title: "AI & Automation Solutions",
    shortDescription:
      "Practical generative AI pipelines and workflow automation that turn hours of manual media or data work into minutes.",
    introduction:
      "We integrate generative AI, automated media rendering, and intelligent data pipelines into production software—focused on measurable utility rather than hype.",
    businessProblems: [
      "High manual effort in producing video, marketing, or content variations.",
      "Disconnected tools requiring constant copy-pasting and manual triggers.",
      "Difficulty managing long-running AI tasks reliably in web apps.",
    ],
    technicalCapabilities: [
      "AI video & media generation pipelines (FFmpeg + Generative models)",
      "Asynchronous job queues and background worker orchestration",
      "Automated content & trend signal aggregation",
      "LLM-assisted workflow automation and prompt engineering",
    ],
    process: [
      "Automation Opportunity & Feasibility Assessment",
      "Pipeline Architecture & Model Integration",
      "Studio UI & Job Monitoring Implementation",
      "Throughput Tuning & Production Rollout",
    ],
    relatedProjectSlugs: ["eigu-platform", "ai-campaign-clipper", "zt-group"],
    iconName: "Cpu",
  },
  {
    id: "ui-ux-design",
    number: "05",
    title: "UI/UX Design",
    shortDescription:
      "Swiss-inspired editorial design systems, product interfaces, and brand-aligned digital experiences built for clarity.",
    introduction:
      "Great software feels effortless. We design structured, high-contrast interfaces with strong typographic hierarchy, clear user flows, and reusable component systems.",
    businessProblems: [
      "Cluttered interfaces that confuse users and increase support overhead.",
      "Lack of visual consistency across web, mobile, and marketing touchpoints.",
      "Designs that look good in static files but break in real engineering.",
    ],
    technicalCapabilities: [
      "Design systems, token architecture & component libraries",
      "Information architecture & user journey mapping",
      "High-fidelity interactive prototypes",
      "Accessible contrast, responsive grids & micro-interaction specs",
    ],
    process: [
      "UX Audit & Competitive Positioning",
      "Wireframing & Information Hierarchy",
      "Visual Design System & Component Specs",
      "Developer Handoff & Implementation QA",
    ],
    relatedProjectSlugs: ["polycards", "hatc", "meyu"],
    iconName: "Layers",
  },
  {
    id: "digital-transformation",
    number: "06",
    title: "Digital Transformation",
    shortDescription:
      "Modernizing legacy processes and fragmented operations into cohesive, scalable digital ecosystems.",
    introduction:
      "We partner with growing businesses to transition manual operations, spreadsheets, and disconnected channels into unified web platforms and automated workflows.",
    businessProblems: [
      "Operational bottlenecks caused by manual tracking and disconnected tools.",
      "Limited visibility into orders, customer journeys, or team workflows.",
      "Need for a scalable technical foundation to support business growth.",
    ],
    technicalCapabilities: [
      "Legacy workflow digitization & custom web portals",
      "API integrations connecting commerce, analytics & operations",
      "Cloud infrastructure setup & automated deployment pipelines",
      "Scalable architecture planning for future product expansion",
    ],
    process: [
      "Operational Discovery & Bottleneck Mapping",
      "Phased Digital Roadmap",
      "Platform Build & System Integration",
      "Team Onboarding & Continuous Improvement",
    ],
    relatedProjectSlugs: ["hatc", "leorank-gg", "zt-group"],
    iconName: "Workflow",
  },
];
