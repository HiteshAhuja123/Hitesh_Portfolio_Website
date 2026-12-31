export type FreelanceProjectKind = "Personal Project" | "Freelance Client";

export type FreelanceProject = {
  name: string;
  kind: FreelanceProjectKind;
  client: string;
  description: string;
  highlights: string[];
  url?: string;
  technologies: string[];
  year: string;
  role: string;
  image?: string;
  caseStudyHref?: string;
};

/**
 * Real freelance and personal project work only — no placeholders or fabricated projects.
 */
export const freelanceProjects: FreelanceProject[] = [
  {
    name: "CinePlex — Movie Ticket Booking System",
    kind: "Personal Project",
    client: "Full-Stack Engineering & AI Build",
    description:
      "Full-stack movie-ticket booking platform covering movie and showtime discovery, seat selection, and a concurrency-safe booking flow built on database-level pessimistic locking with a transactional hold/confirm/cancel model. Includes weekday/weekend/premium dynamic pricing and an agentic AI booking assistant using Spring AI and Gemini tool-calling.",
    highlights: [
      "Pessimistic row locking & transactional holds",
      "Dynamic weekday / weekend / premium pricing",
      "Agentic AI assistant with Spring AI & Gemini",
    ],
    technologies: ["Java 21", "Spring Boot", "PostgreSQL", "React", "Spring AI"],
    year: "2025",
    role: "Full Stack Development",
    image: "/cineplex.png",
    caseStudyHref: "/projects/cineplex",
  },
  {
    name: "Radheshyam Glass House",
    kind: "Freelance Client",
    client: "Artisan glass & mirror business · Ulhasnagar",
    description:
      "End-to-end digital build for a 30-year-old artisan glass business — a Sanity-powered Next.js storefront with ISR and a live ₹/sqft price calculator, plus a Node.js + PostgreSQL CRM with JWT-based role access and a 9-stage inquiry-to-dispatch workflow.",
    highlights: [
      "Client-owned Sanity CMS with ISR publishing",
      "Instant ₹/sqft client-side price calculator",
      "9-stage inquiry-to-dispatch CRM with role access",
    ],
    technologies: ["Next.js 14", "Sanity CMS", "Node.js", "PostgreSQL", "ISR"],
    year: "2025",
    role: "Design & Full Stack Development",
    image: "/radheshyam-glass-house.png",
    caseStudyHref: "/projects/cms",
  },
];
