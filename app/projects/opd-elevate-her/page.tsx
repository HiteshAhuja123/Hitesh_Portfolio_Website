import type { Metadata } from "next";
import {
  CaseStudyLayout,
  StudyList,
  StudySection,
} from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "OPD & Elevate Her Healthcare Marketplace",
  description:
    "Frontend / full-stack product engineering for a healthcare marketplace within an insurance ecosystem.",
};

export default function OpdElevateHerCaseStudyPage() {
  return (
    <CaseStudyLayout
      slug="opd-elevate-her"
      category="Selected Work · 02"
      title="Healthcare OPD & Elevate Her Marketplace"
      subtitle="A healthcare marketplace within an insurance ecosystem spanning multiple OPD service verticals and a dedicated women's-health experience."
      role="Frontend / Full-Stack Product Engineer"
      timeline="ICICI Lombard"
      stack={["Next.js", "React", "TypeScript"]}
      artwork="opd"
    >
      <StudySection label="Overview">
        <p>
          A healthcare marketplace within an insurance ecosystem, offering OPD and healthcare
          services across multiple verticals, along with Elevate Her — a dedicated
          women&apos;s-health section.
        </p>
        <p className="mt-4 text-[var(--ink-muted)]">
          I contributed as a frontend / full-stack product engineer.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <StudyList
          items={[
            "Built marketplace UI and user flows across multiple service verticals",
            "Worked on client-side state management and integration with backend services",
            "Contributed to real-time features, analytics and performance optimisation",
            "Collaborated with cross-functional teams on delivery and deployment",
          ]}
        />
        <div className="mt-5 rounded-[14px] border border-[var(--border-hairline)] bg-[var(--bg-tint)]/65 px-4 py-3 text-[13.5px] text-[var(--ink-secondary)]">
          Details for this project are intentionally kept high-level due to confidentiality.
        </div>
      </StudySection>
    </CaseStudyLayout>
  );
}
