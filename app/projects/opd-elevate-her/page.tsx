import type { Metadata } from "next";
import { CaseStudyLayout, StudySection } from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "OPD & Elevate Her Healthcare Marketplace",
  description:
    "Frontend / full-stack product engineering for a healthcare marketplace within an insurance ecosystem.",
};

export default function OpdElevateHerCaseStudyPage() {
  return (
    <CaseStudyLayout title="OPD & Elevate Her Healthcare Marketplace">

      <StudySection label="Overview">
        <p>
          A healthcare marketplace within an insurance ecosystem, offering OPD and healthcare services
          across multiple verticals, along with a dedicated women&apos;s-health section.
        </p>
        <p className="mt-4 text-zinc-500">
          I contributed as a frontend / full-stack product engineer.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <ul className="list-disc space-y-2 pl-5 marker:text-zinc-500">
          <li>Built marketplace UI and user flows across multiple service verticals</li>
          <li>Worked on client-side state management and integration with backend services</li>
          <li>Contributed to real-time features, analytics and performance optimisation</li>
          <li>Collaborated with cross-functional teams on delivery and deployment</li>
        </ul>
        <p className="mt-4 text-zinc-500 text-sm">
          Details are intentionally kept high-level due to confidentiality.
        </p>
      </StudySection>

      <StudySection label="Tech Stack">
        <p className="text-sm">Next.js · React · TypeScript</p>
      </StudySection>

    </CaseStudyLayout>
  );
}
