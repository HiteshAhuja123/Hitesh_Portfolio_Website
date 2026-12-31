export const SITE_LINKS = {
  name: "Hitesh Ahuja",
  role: "Full Stack Software Engineer",
  location: "Mumbai, India",
  email: "hitesh2211ahuja@gmail.com",
  linkedin: "https://www.linkedin.com/in/hitesh-ahuja-2b430a246",
  gitlab: "https://gitlab.com/Hitesh-Ahuja",
  resume: "/resume.pdf",
} as const;

export const NAV_ITEMS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Work", href: "/#projects" },
  { id: "freelance", label: "Freelance", href: "/#freelance" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type AccentTone = "blue" | "lavender" | "coral" | "ice";

export type MetricItem = {
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  detail: string;
  tone: AccentTone;
};

export const METRICS: MetricItem[] = [
  {
    value: 1.5,
    decimals: 1,
    suffix: "+",
    label: "Years of experience",
    detail: "Shipping customer-facing products",
    tone: "blue",
  },
  {
    value: 6,
    decimals: 0,
    suffix: "",
    label: "Products shipped",
    detail: "Enterprise, client & personal",
    tone: "lavender",
  },
  {
    value: 91,
    decimals: 0,
    suffix: "",
    label: "Lighthouse score",
    detail: "Performance lifted from 58 → 91",
    tone: "coral",
  },
  {
    value: 10,
    decimals: 0,
    suffix: "K+",
    label: "Daily API requests",
    detail: "Handled reliably in production",
    tone: "ice",
  },
];

export type CapabilityItem = {
  title: string;
  description: string;
  icon: "layout" | "layers" | "plug" | "sparkles" | "gauge" | "shield";
  tone: AccentTone;
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Frontend Engineering",
    description: "Accessible, responsive React, Next.js and Angular interfaces engineered with crisp visual polish.",
    icon: "layout",
    tone: "blue",
  },
  {
    title: "Full-Stack Product Dev",
    description: "Taking features end to end from component architecture and state management through to backend integration.",
    icon: "layers",
    tone: "lavender",
  },
  {
    title: "API Integration",
    description: "Clean, resilient client contracts, typed payloads and dependable request lifecycles across complex journeys.",
    icon: "plug",
    tone: "ice",
  },
  {
    title: "AI-Powered Experiences",
    description: "Conversational interfaces, streaming UX and agentic workflows designed to feel natural and immediate.",
    icon: "sparkles",
    tone: "coral",
  },
  {
    title: "Performance Optimization",
    description: "Core Web Vitals, bundle discipline and smooth animation budgets that hold up on real mobile devices.",
    icon: "gauge",
    tone: "blue",
  },
  {
    title: "Production-Ready Systems",
    description: "Pragmatic architecture, maintainability and CI/CD discipline built for real-world customer traffic.",
    icon: "shield",
    tone: "lavender",
  },
];

export type ProjectArtworkId = "chatbot" | "opd" | "campaign" | "home";

export type SelectedProject = {
  number: string;
  slug: string;
  href: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  artwork: ProjectArtworkId;
  tone: AccentTone;
};

export const SELECTED_PROJECTS: SelectedProject[] = [
  {
    number: "01",
    slug: "chatbot",
    href: "/projects/chatbot",
    category: "AI · Frontend Engineering",
    title: "Conversational AI Travel Insurance Journey",
    description:
      "Built the frontend for a guided conversational travel-insurance purchase experience — unifying quote generation, KYC, payment and policy issuance into one fluid chat flow.",
    technologies: ["Next.js", "React", "TypeScript"],
    outcomes: ["~60% LLM cost reduction", "<200ms structured steps", "Lighthouse 58 → 91"],
    artwork: "chatbot",
    tone: "blue",
  },
  {
    number: "02",
    slug: "opd-elevate-her",
    href: "/projects/opd-elevate-her",
    category: "Full Stack · Healthcare",
    title: "Healthcare OPD & Elevate Her Marketplace",
    description:
      "Contributed to a multi-vertical healthcare and OPD marketplace inside an insurance ecosystem, including Elevate Her — a dedicated women's-health experience.",
    technologies: ["Next.js", "React", "TypeScript"],
    outcomes: ["Multiple service verticals", "Dedicated women's-health section"],
    artwork: "opd",
    tone: "coral",
  },
  {
    number: "03",
    slug: "icici-lombard",
    href: "/projects/icici-lombard",
    category: "Frontend · Performance",
    title: "Travel Insurance Campaign Platform",
    description:
      "Mobile-first campaign landing experience built for social-media traffic around a streamlined 6-step quote journey with Lighthouse performance as the primary goal.",
    technologies: ["Next.js", "TypeScript"],
    outcomes: ["Time-to-quote 5 min → 2.5 min", "10K+ daily API requests", "GA4 / GTM funnel tracking"],
    artwork: "campaign",
    tone: "ice",
  },
  {
    number: "04",
    slug: "home-insurance",
    href: "/projects/home-insurance",
    category: "Frontend · Insurance",
    title: "Home Insurance Platform",
    description:
      "Self-service Angular purchase flow taking customers from property details, quotes and add-on coverage selection through KYC, payment and policy issuance.",
    technologies: ["Angular", "TypeScript", "RxJS"],
    outcomes: ["Self-service quote to policy", "7–8 business-driven CRs"],
    artwork: "home",
    tone: "lavender",
  },
];

export type SkillGroup = {
  id: string;
  label: string;
  subtitle: string;
  icon: "monitor" | "code" | "server" | "sparkles" | "cloud" | "database" | "radio";
  tone: AccentTone;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    subtitle: "Component systems, reactive state & styling",
    icon: "monitor",
    tone: "blue",
    skills: [
      "Next.js",
      "React",
      "Angular",
      "TypeScript",
      "JavaScript",
      "RxJS",
      "Zustand",
      "TanStack Query",
      "Tailwind CSS",
    ],
  },
  {
    id: "languages",
    label: "Languages",
    subtitle: "Typed web, backend & query foundations",
    icon: "code",
    tone: "lavender",
    skills: ["TypeScript", "JavaScript", "Java", "Python", "C#", "SQL"],
  },
  {
    id: "backend",
    label: "Backend",
    subtitle: "REST services, auth & full-stack APIs",
    icon: "server",
    tone: "ice",
    skills: ["FastAPI", ".NET Core", "Node.js", "Spring Boot", "REST APIs", "JWT"],
  },
  {
    id: "ai",
    label: "AI",
    subtitle: "Agentic workflows, streaming & retrieval",
    icon: "sparkles",
    tone: "coral",
    skills: ["LLM Integration", "RAG", "MCP", "Spring AI", "AI Agents", "SSE"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    subtitle: "Containers, environments & delivery pipelines",
    icon: "cloud",
    tone: "blue",
    skills: ["AWS EC2", "AWS Secrets Manager", "Docker", "Jenkins CI/CD", "Git", "Postman"],
  },
  {
    id: "databases",
    label: "Databases",
    subtitle: "Relational transactions & document stores",
    icon: "database",
    tone: "lavender",
    skills: ["PostgreSQL", "Oracle DB", "MongoDB", "MySQL"],
  },
  {
    id: "realtime",
    label: "Realtime & Integrations",
    subtitle: "Live channels, maps, analytics & quality",
    icon: "radio",
    tone: "coral",
    skills: ["SignalR", "Google Maps", "CleverTap", "GA4", "GTM", "Lighthouse", "OCR / ICR"],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  tags: string[];
};

export const EXPERIENCE_ROLES: ExperienceItem[] = [
  {
    company: "ICICI Lombard General Insurance",
    role: "Full Stack Developer",
    period: "Aug 2025 – Present",
    location: "Mumbai, India",
    current: true,
    summary: "Building customer-facing digital insurance journeys and healthcare products across the frontend-to-API lifecycle.",
    bullets: [
      "Built the frontend for a conversational travel-insurance purchase journey (Next.js, React, TypeScript) covering quote, KYC and payment flows.",
      "Contributed to the OPD & Elevate Her healthcare marketplace (Next.js, React) across multiple service verticals.",
      "Contributed to the Angular home-insurance purchase journey with reactive forms, RxJS state and premium / add-on integrations.",
      "Delivered 7–8 business-driven change requests across insurance products, primarily on the frontend.",
      "Worked across the frontend-to-API lifecycle, including deployment and CI/CD contributions.",
    ],
    tags: ["Next.js", "React", "Angular", "TypeScript", "API Integration", "CI/CD"],
  },
  {
    company: "ICICI Lombard General Insurance",
    role: "Software Engineer Intern",
    period: "Feb 2025 – Aug 2025",
    location: "Mumbai, India",
    summary: "Owned requirement-gathering and frontend delivery for a mobile-first travel-insurance campaign journey.",
    bullets: [
      "Built and shipped a mobile-first Next.js travel-insurance campaign landing journey reached from YouTube and Instagram ads, owning the 6-step quote flow.",
      "Reduced time-to-quote from ~5 minutes to ~2.5 minutes through focused frontend and Lighthouse performance optimization.",
      "Implemented GA4 and GTM funnel tracking across key interactions on an application handling 10K+ daily API requests.",
    ],
    tags: ["Next.js", "TypeScript", "Performance", "Lighthouse", "GA4 / GTM"],
  },
];

export const EDUCATION = {
  degree: "B.E. Computer Engineering",
  institution: "Thadomal Shahani Engineering College, Bandra, Mumbai",
  period: "2021 – 2025",
  score: "CGPA 8.42 / 10",
} as const;

export type CaseStudyMeta = {
  slug: string;
  href: string;
  title: string;
  category: string;
  backHref: "/#projects" | "/#freelance";
  backLabel: string;
};

export const CASE_STUDIES: CaseStudyMeta[] = [
  {
    slug: "chatbot",
    href: "/projects/chatbot",
    title: "Conversational AI Travel Insurance Journey",
    category: "Selected Work · 01",
    backHref: "/#projects",
    backLabel: "Selected Work",
  },
  {
    slug: "opd-elevate-her",
    href: "/projects/opd-elevate-her",
    title: "Healthcare OPD & Elevate Her Marketplace",
    category: "Selected Work · 02",
    backHref: "/#projects",
    backLabel: "Selected Work",
  },
  {
    slug: "icici-lombard",
    href: "/projects/icici-lombard",
    title: "Travel Insurance Campaign Platform",
    category: "Selected Work · 03",
    backHref: "/#projects",
    backLabel: "Selected Work",
  },
  {
    slug: "home-insurance",
    href: "/projects/home-insurance",
    title: "Home Insurance Platform",
    category: "Selected Work · 04",
    backHref: "/#projects",
    backLabel: "Selected Work",
  },
  {
    slug: "cineplex",
    href: "/projects/cineplex",
    title: "CinePlex — Movie Ticket Booking System",
    category: "Personal Project",
    backHref: "/#freelance",
    backLabel: "Personal & Freelance",
  },
  {
    slug: "cms",
    href: "/projects/cms",
    title: "Radheshyam Glass House",
    category: "Freelance Client Work",
    backHref: "/#freelance",
    backLabel: "Personal & Freelance",
  },
];
