export const SITE_LINKS = {
  name: "Hitesh Ahuja",
  role: "Full Stack Software Engineer",
  company: "ICICI Lombard",
  location: "Mumbai, India",
  email: "hitesh2211ahuja@gmail.com",
  linkedin: "https://www.linkedin.com/in/hitesh-ahuja-2b430a246",
  gitlab: "https://gitlab.com/Hitesh-Ahuja",
  resume: "/resume.pdf",
} as const;

export const NAV_ITEMS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "projects", label: "Work", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "skills", label: "Stack", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export type TechId =
  | "nextjs"
  | "react"
  | "angular"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "nodejs"
  | "java"
  | "spring"
  | "python"
  | "fastapi"
  | "dotnet"
  | "postgresql"
  | "sanity"
  | "docker"
  | "aws"
  | "ai"
  | "rxjs";

export type ProjectArtworkId = "chatbot" | "opd" | "campaign" | "home";

export type PortfolioProject = {
  slug: string;
  href: string;
  title: string;
  kind: "Work" | "Personal" | "Client";
  year: string;
  oneLiner: string;
  metric?: string;
  technologies: { label: string; icon: TechId }[];
  featured: boolean;
  artwork?: ProjectArtworkId;
  image?: { src: string; alt: string };
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "chatbot",
    href: "/projects/chatbot",
    title: "Conversational AI Travel Insurance",
    kind: "Work",
    year: "2025",
    oneLiner:
      "Frontend for a guided conversational travel-insurance journey replacing multi-screen forms.",
    metric: "Lighthouse 58 → 91 · ~60% lower LLM cost",
    technologies: [
      { label: "Next.js", icon: "nextjs" },
      { label: "React", icon: "react" },
      { label: "TypeScript", icon: "typescript" },
      { label: "AI", icon: "ai" },
    ],
    featured: true,
    artwork: "chatbot",
  },
  {
    slug: "opd-elevate-her",
    href: "/projects/opd-elevate-her",
    title: "Healthcare Marketplace & Elevate Her",
    kind: "Work",
    year: "2025",
    oneLiner:
      "Multi-vertical OPD healthcare marketplace and women's-health experience inside an insurance ecosystem.",
    technologies: [
      { label: "Next.js", icon: "nextjs" },
      { label: "React", icon: "react" },
      { label: "TypeScript", icon: "typescript" },
    ],
    featured: true,
    artwork: "opd",
  },
  {
    slug: "cineplex",
    href: "/projects/cineplex",
    title: "CinePlex",
    kind: "Personal",
    year: "2025",
    oneLiner:
      "Movie booking platform with pessimistic-lock seat reservations, dynamic pricing, and an agentic AI assistant.",
    technologies: [
      { label: "Java", icon: "java" },
      { label: "Spring Boot", icon: "spring" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "React", icon: "react" },
      { label: "Spring AI", icon: "ai" },
    ],
    featured: true,
    image: { src: "/cineplex.png", alt: "CinePlex movie discovery and booking platform" },
  },
  {
    slug: "cms",
    href: "/projects/cms",
    title: "Radheshyam Glass House",
    kind: "Client",
    year: "2025",
    oneLiner:
      "Sanity-powered Next.js storefront, live price calculator, and a 9-stage PostgreSQL CRM for an artisan glass business.",
    technologies: [
      { label: "Next.js", icon: "nextjs" },
      { label: "Sanity CMS", icon: "sanity" },
      { label: "Node.js", icon: "nodejs" },
      { label: "PostgreSQL", icon: "postgresql" },
    ],
    featured: true,
    image: {
      src: "/radheshyam-glass-house.png",
      alt: "Radheshyam Glass House storefront homepage",
    },
  },
  {
    slug: "icici-lombard",
    href: "/projects/icici-lombard",
    title: "Travel Insurance Campaign Platform",
    kind: "Work",
    year: "2025",
    oneLiner:
      "Mobile-first 6-step quote journey for social campaigns — cut time-to-quote from ~5 min to 2.5 min across 10K+ daily requests.",
    technologies: [
      { label: "Next.js", icon: "nextjs" },
      { label: "TypeScript", icon: "typescript" },
    ],
    featured: false,
    artwork: "campaign",
  },
  {
    slug: "home-insurance",
    href: "/projects/home-insurance",
    title: "Home Insurance Platform",
    kind: "Work",
    year: "2025",
    oneLiner:
      "Self-service Angular purchase flow taking homeowners from property details and add-ons to policy issuance.",
    technologies: [
      { label: "Angular", icon: "angular" },
      { label: "TypeScript", icon: "typescript" },
      { label: "RxJS", icon: "rxjs" },
    ],
    featured: false,
    artwork: "home",
  },
];

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  bullets: string[];
};

export const EXPERIENCE_ROLES: ExperienceItem[] = [
  {
    id: "full-stack",
    company: "ICICI Lombard General Insurance",
    role: "Full Stack Developer",
    period: "Aug 2025 – Present",
    location: "Mumbai",
    current: true,
    summary:
      "Building customer-facing web journeys, a healthcare marketplace, and AI-assisted flows across the frontend-to-API stack.",
    bullets: [
      "Built the frontend for a conversational travel-insurance purchase journey covering quote, KYC and payment flows.",
      "Contributed to the OPD & Elevate Her healthcare marketplace across multiple service verticals.",
      "Contributed to the Angular home-insurance purchase journey with reactive forms, RxJS state and add-on integrations.",
      "Delivered 7–8 business-driven change requests across insurance products and supported deployment and CI/CD workflows.",
    ],
  },
  {
    id: "intern",
    company: "ICICI Lombard General Insurance",
    role: "Software Engineer Intern",
    period: "Feb 2025 – Aug 2025",
    location: "Mumbai",
    summary:
      "Owned a mobile-first travel-insurance campaign journey focused on Lighthouse speed and conversion flow.",
    bullets: [
      "Built and shipped a mobile-first Next.js 6-step quote journey reached from YouTube and Instagram ads.",
      "Reduced time-to-quote from ~5 minutes to ~2.5 minutes through focused frontend and Lighthouse optimisation.",
      "Implemented GA4 and GTM funnel tracking across key steps on an app handling 10K+ daily API requests.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.E. Computer Engineering",
  institution: "Thadomal Shahani Engineering College, Mumbai",
  period: "2021 – 2025",
  score: "CGPA 8.42 / 10",
} as const;

export const CORE_STACK: { label: string; icon: TechId; area: string }[] = [
  { label: "Next.js", icon: "nextjs", area: "Frontend" },
  { label: "React", icon: "react", area: "Frontend" },
  { label: "TypeScript", icon: "typescript", area: "Language" },
  { label: "Angular", icon: "angular", area: "Frontend" },
  { label: "Tailwind CSS", icon: "tailwind", area: "Styling" },
  { label: "Node.js", icon: "nodejs", area: "Backend" },
  { label: "Java & Spring", icon: "spring", area: "Backend" },
  { label: "Python & FastAPI", icon: "python", area: "Backend" },
  { label: ".NET Core", icon: "dotnet", area: "Backend" },
  { label: "PostgreSQL", icon: "postgresql", area: "Database" },
  { label: "AI & Agents", icon: "ai", area: "AI / LLM" },
  { label: "Docker & AWS", icon: "docker", area: "Infra" },
];

export const FULL_TOOLKIT_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "Frontend",
    items: [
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
    label: "Languages & Backend",
    items: [
      "Java",
      "Python",
      "C#",
      "SQL",
      "FastAPI",
      ".NET Core",
      "Node.js",
      "Spring Boot",
      "REST APIs",
      "JWT",
    ],
  },
  {
    label: "AI, Data & Delivery",
    items: [
      "LLM Integration",
      "RAG",
      "MCP",
      "Spring AI",
      "AI Agents",
      "SSE",
      "PostgreSQL",
      "Oracle DB",
      "MongoDB",
      "MySQL",
      "AWS EC2",
      "AWS Secrets Manager",
      "Docker",
      "Jenkins CI/CD",
      "SignalR",
      "Google Maps",
      "CleverTap",
      "GA4 / GTM",
      "Lighthouse",
      "OCR / ICR",
    ],
  },
];

export type CaseStudyMeta = {
  slug: string;
  href: string;
  title: string;
  kind: "Work" | "Personal" | "Client";
};

export const CASE_STUDIES: CaseStudyMeta[] = PORTFOLIO_PROJECTS.map((p) => ({
  slug: p.slug,
  href: p.href,
  title: p.title,
  kind: p.kind,
}));
