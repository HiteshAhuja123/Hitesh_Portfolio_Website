import type { Metadata } from "next";
import {
  ArchBlock,
  CaseStudyLayout,
  ChallengeCard,
  MetricGrid,
  StudyList,
  StudySection,
} from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Radheshyam Glass House — End-to-End Digital Build",
  description:
    "End-to-end digital build for a 30-year-old artisan glass business — a Sanity-powered Next.js storefront with ISR and a live price calculator, plus a Node.js + PostgreSQL CRM with JWT role access and a 9-stage inquiry-to-dispatch workflow.",
};

export default function CmsCaseStudyPage() {
  return (
    <CaseStudyLayout
      slug="cms"
      category="Freelance Client Work"
      title="Radheshyam Glass House"
      subtitle="End-to-end digital storefront, Sanity CMS, instant ₹/sqft price calculator and a custom 9-stage CRM for a 30-year-old artisan mirror and glass business."
      role="Design & Full Stack Development"
      timeline="2025 · Ulhasnagar"
      stack={["Next.js 14", "Sanity CMS", "Node.js", "PostgreSQL", "ISR", "Resend"]}
      image={{
        src: "/radheshyam-glass-house.png",
        alt: "Radheshyam Glass House storefront homepage",
      }}
    >
      <StudySection label="Overview">
        <p>
          Radheshyam Glass House is a 30-year-old artisan mirror and glass business in Ulhasnagar,
          Maharashtra that operated entirely on word-of-mouth with no digital presence. I designed
          and built their complete digital setup from scratch: a performant, content-managed
          storefront that lets a non-technical client run their own catalogue, gallery and pricing —
          and a separate full-stack CRM (React, Node.js, PostgreSQL) that tracks every customer
          inquiry through a 9-stage inquiry-to-dispatch workflow with JWT-based role access.
        </p>
      </StudySection>

      <StudySection label="Problem Statement">
        <p>
          Local artisan businesses with premium products lose customers to competitors who simply
          show up on Google. The client&apos;s target audience — interior designers, hotels and
          homeowners — starts their search online. Without a website, Radheshyam Glass House was
          invisible to this discovery channel.
        </p>
        <p className="mt-4 text-[var(--ink-muted)]">
          The harder problem: who maintains the site after launch? Because the owner is
          non-technical, any workflow needing developer involvement for routine updates would become
          a bottleneck within weeks. The core product goal was permanent client independence.
        </p>
      </StudySection>

      <StudySection label="Product Thinking">
        <p className="font-semibold text-[var(--ink-primary)]">Target users</p>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            "Interior designers",
            "Premium homeowners",
            "Hotel & office buyers",
            "Business owner (CMS)",
          ].map((user) => (
            <div
              key={user}
              className="rounded-[12px] border border-[var(--border-hairline)] bg-white px-3.5 py-2.5 text-center text-[13px] font-medium text-[var(--ink-secondary)]"
            >
              {user}
            </div>
          ))}
        </div>

        <p className="mt-6 mb-3 font-semibold text-[var(--ink-primary)]">Key use cases</p>
        <StudyList
          items={[
            "Browse product catalogue → enquire via WhatsApp or contact form",
            "Estimate project cost → get instant ₹/sqft calculation with zero API calls",
            "View past project gallery → build trust before reaching out",
            "Client adds new products or photos in Sanity → ISR auto-publishes within 1 hour",
          ]}
        />
      </StudySection>

      <StudySection label="Key Features">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {[
            [
              "Dynamic product collections",
              "CMS-driven catalogue with categories (Designer Mirrors, Illuminated Mirrors, etc.) and slug-based detail routes.",
            ],
            [
              "Live price calculator",
              "H × W input produces instant ₹ estimates at ₹600/sqft base rate using pure client React state with zero API overhead.",
            ],
            [
              "Project gallery",
              "Completed residential, hotel and office installations delivered via Sanity CDN with automatic format transforms.",
            ],
            [
              "Enquiry form + WhatsApp",
              "Next.js Route Handler → Resend API straight to the owner's inbox, alongside a fast-response WhatsApp CTA.",
            ],
            [
              "Standalone CMS Studio",
              "Sanity Studio deployed on a separate subdomain with Editor-role access so the client owns catalogue and banner updates independently.",
            ],
          ].map(([feature, desc]) => (
            <div
              key={feature}
              className="rounded-[16px] border border-[var(--border-hairline)] bg-white p-4"
            >
              <h3 className="text-[14.5px] font-semibold text-[var(--ink-primary)]">{feature}</h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--ink-muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </StudySection>

      <StudySection label="CRM — Inquiry to Dispatch">
        <p className="mb-4">
          The storefront captures demand; the CRM is where the business acts on it. Built as a
          separate full-stack application — React frontend, Node.js API and PostgreSQL — with
          JWT-based authentication and role access separating owner and staff actions.
        </p>
        <StudyList
          items={[
            "Every enquiry (form or WhatsApp hand-off) becomes a tracked record",
            "9-stage workflow moving each job from initial contact through quotation, approval, production and dispatch",
            "Role-based access separating owner-level approvals from staff status updates",
            "Full status history giving the owner a single view of active and blocked jobs",
          ]}
        />
      </StudySection>

      <StudySection label="Architecture & Data Flow">
        <ArchBlock
          lines={[
            "Product page (ISR): Browser → Vercel Edge CDN → Server Component → GROQ → Sanity CDN",
            "Enquiry form: Form submit → POST /api/contact → Resend API → Owner inbox",
            "Rendering strategy:",
            "  ISR (1hr revalidation) — /collections, /collections/[slug], /gallery",
            "  CSR — Price calculator (pure React state, zero API calls)",
            "  SSG — /about, /contact",
            "CRM app: React SPA → Node.js API (JWT RBAC) → PostgreSQL",
          ]}
        />
      </StudySection>

      <StudySection label="Challenges & Solutions">
        <div className="space-y-4">
          <ChallengeCard
            title="Non-technical client with zero developer dependency"
            problem="The client manages a physical store and cannot edit code or call a developer for routine product uploads."
            solution="Deployed Sanity Studio on a dedicated subdomain with the client's own Editor account and a clear step-by-step operating guide."
          />
          <ChallengeCard
            title="Variable pricing per product and custom finish"
            problem="Glass pricing varies by size, thickness, finish and edge work, so a single flat rate could mislead buyers."
            solution="Two-layer pricing: an indicative global base rate in the calculator plus per-product pricing fields in Sanity, clearly prompting custom enquiries."
          />
          <ChallengeCard
            title="ISR revalidation window vs. instant publish"
            problem="60-minute ISR caching means newly added products don't appear immediately on the storefront."
            solution="Documented the 1-hour refresh window upfront (with a 30-second manual redeploy option) and scoped Sanity webhooks → revalidatePath() for instant on-demand ISR next."
          />
        </div>
      </StudySection>

      <StudySection label="Impact & Results">
        <MetricGrid
          items={[
            { value: "0 → Live", label: "Digital presence built from scratch", tone: "blue" },
            { value: "~60%", label: "Image payload reduction via CDN", tone: "lavender" },
            { value: "0 devs", label: "Needed for ongoing content updates", tone: "coral" },
          ]}
        />
        <div className="mt-5 rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-tint)]/60 p-4.5 text-[14px] leading-[1.7] text-[var(--ink-secondary)]">
          The most meaningful outcome is that a 30-year-old traditional business now runs its own
          professional storefront and inquiry pipeline without recurring developer dependency.
        </div>
      </StudySection>
    </CaseStudyLayout>
  );
}
