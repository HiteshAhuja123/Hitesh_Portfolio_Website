import type { Metadata } from "next";
import {
  CaseStudyLayout,
  MetricGrid,
  StudyList,
  StudySection,
} from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Travel Insurance Campaign Platform",
  description:
    "Internship project at ICICI Lombard — a mobile-first Next.js travel-insurance campaign landing journey with a 6-step quote flow, focused on Lighthouse and frontend performance.",
};

export default function IciciLombardCaseStudyPage() {
  return (
    <CaseStudyLayout
      slug="icici-lombard"
      category="Selected Work · 03"
      title="Travel Insurance Campaign Platform"
      subtitle="A mobile-first campaign landing destination designed for paid social traffic, focused on speed, progressive discovery and Lighthouse performance."
      role="Software Engineer Intern"
      timeline="Feb 2025 – Aug 2025"
      stack={["Next.js", "React", "TypeScript", "GA4 / GTM"]}
      artwork="campaign"
    >
      <StudySection label="Overview">
        <p>
          A mobile-first web application built at ICICI Lombard that serves as the landing
          destination for YouTube and Instagram travel-insurance campaigns. Users arrive from an ad
          and move through a{" "}
          <strong className="font-semibold text-[var(--ink-primary)]">6-step quote flow</strong> —
          destination, travel dates, travellers, health information, DOB and mobile number — before
          being handed to a quote comparison page.
        </p>
        <p className="mt-4 text-[var(--ink-muted)]">
          This was my primary internship project. I owned requirement-gathering and the
          implementation of the quote flow, with frontend performance and Lighthouse as the explicit
          objective.
        </p>
      </StudySection>

      <StudySection label="Problem & Context">
        <p>
          The existing journey was desktop-first and form-heavy, and most users arriving from paid
          social campaigns dropped off before generating a quote. For a campaign-driven product,
          load time and every extra field carry a direct cost, so the brief was a fast, guided
          experience designed specifically for mobile.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <StudyList
          items={[
            "Gathered requirements and built the 6-step progressive quote flow end to end",
            "Focused on frontend performance and Lighthouse — the primary objective set for the project",
            "Implemented conditional step logic so steps render dynamically based on earlier answers",
            "Added GA4 / GTM events across key interactions to track funnel progression and drop-offs",
          ]}
        />
      </StudySection>

      <StudySection label="Verified Impact">
        <MetricGrid
          items={[
            { value: "5 → 2.5 min", label: "Time-to-quote reduced by half", tone: "blue" },
            { value: "10K+", label: "Daily API requests handled", tone: "lavender" },
            { value: "GA4 / GTM", label: "End-to-end funnel visibility", tone: "coral" },
          ]}
        />
      </StudySection>
    </CaseStudyLayout>
  );
}
