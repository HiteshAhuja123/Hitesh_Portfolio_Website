import type { Metadata } from "next";
import {
  CaseStudyLayout,
  ChallengeCard,
  MetricGrid,
  StudyList,
  StudySection,
} from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Travel Insurance Conversational AI",
  description:
    "Frontend engineering for a conversational travel-insurance purchase journey at ICICI Lombard — Next.js, React and TypeScript.",
};

export default function ChatbotCaseStudyPage() {
  return (
    <CaseStudyLayout
      slug="chatbot"
      category="Selected Work · 01"
      title="Conversational AI Travel Insurance Journey"
      subtitle="Replacing a traditional multi-screen insurance funnel with a single guided conversational purchase experience."
      role="Frontend Engineer"
      timeline="ICICI Lombard"
      stack={["Next.js", "React", "TypeScript"]}
      artwork="chatbot"
    >
      <StudySection label="Overview">
        <p>
          A conversational travel-insurance purchase platform built at ICICI Lombard that replaces a
          traditional multi-screen journey with a single guided chat interface. In one conversation
          the user moves through quote generation, plan selection, applicant details, insured
          details, KYC, payment and policy issuance.
        </p>
        <p className="mt-4 text-[var(--ink-muted)]">
          I contributed primarily on the frontend — building the conversational UI and its rendering
          layer.
        </p>
      </StudySection>

      <StudySection label="Problem & Context">
        <p>
          Traditional insurance funnels are built around forms, not people. The same data is
          re-entered across disconnected screens, plan comparisons are buried behind jargon, and KYC
          and payment — where intent is highest — are also where users drop off. The business wanted
          a single, auditable, conversational journey that keeps compliance and data accuracy
          intact.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <StudyList
          items={[
            "Built the conversational UI and message rendering for the full purchase journey",
            "Implemented the streaming client and dynamic rendering of backend responses as interactive components",
            "Handled validation, session handling and responsive mobile UX",
            "Integrated the frontend with backend services across the purchase journey",
          ]}
        />
        <p className="mt-4 text-[13.5px] text-[var(--ink-muted)]">
          The backend was owned by the wider team; my work sat on the client.
        </p>
      </StudySection>

      <StudySection label="Key Frontend Challenge">
        <ChallengeCard
          title="Mobile animation performance"
          problem="Multiple plan cards animating simultaneously dropped frame rate on mid-range mobile devices."
          solution="Serialised card transitions with AnimatePresence mode='wait' and auto-expanded the recommended plan on mobile to cut concurrent animation work."
        />
      </StudySection>

      <StudySection label="Verified Impact">
        <MetricGrid
          items={[
            { value: "~60% ↓", label: "LLM cost reduction", tone: "blue" },
            { value: "<200ms", label: "Response on structured journey steps", tone: "lavender" },
            { value: "58 → 91", label: "Lighthouse score across the platform", tone: "coral" },
          ]}
        />
        <p className="mt-5 text-[14px] text-[var(--ink-muted)]">
          The conversational journey replaced a long multi-screen flow with a single guided
          conversation.
        </p>
      </StudySection>
    </CaseStudyLayout>
  );
}
