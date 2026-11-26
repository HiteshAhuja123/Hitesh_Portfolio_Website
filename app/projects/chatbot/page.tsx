import type { Metadata } from "next";
import { CaseStudyLayout, StudySection } from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Travel Insurance Conversational AI",
  description:
    "Frontend engineering for a conversational travel-insurance purchase journey at ICICI Lombard — Next.js, React and TypeScript.",
};

export default function ChatbotCaseStudyPage() {
  return (
    <CaseStudyLayout title="Travel Insurance Conversational AI">

      <StudySection label="Overview">
        <p>
          A conversational travel-insurance purchase platform built at ICICI Lombard that replaces a
          traditional multi-screen journey with a single guided chat interface. In one conversation the
          user moves through quote generation, plan selection, applicant details, insured details, KYC,
          payment and policy issuance.
        </p>
        <p className="mt-4 text-zinc-500">
          I contributed primarily on the frontend — building the conversational UI and its rendering layer.
        </p>
      </StudySection>

      <StudySection label="Problem / Context">
        <p>
          Traditional insurance funnels are built around forms, not people. The same data is re-entered
          across disconnected screens, plan comparisons are buried behind jargon, and KYC and payment —
          where intent is highest — are also where users drop off. The business wanted a single,
          auditable, conversational journey that keeps compliance and data accuracy intact.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <ul className="list-disc space-y-2 pl-5 marker:text-zinc-500">
          <li>Built the conversational UI and message rendering for the full purchase journey</li>
          <li>Implemented the streaming client and dynamic rendering of backend responses as interactive components</li>
          <li>Handled validation, session handling and responsive/mobile UX</li>
          <li>Integrated the frontend with backend services across the purchase journey</li>
        </ul>
        <p className="mt-4 text-zinc-500 text-sm">
          The backend was owned by the wider team; my work sat on the client.
        </p>
      </StudySection>

      <StudySection label="Key Engineering Challenges">
        <div className="space-y-8">
          <div>
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">Mobile animation performance</h4>
            <p className="text-zinc-500 mt-2 text-sm">
              Multiple plan cards animating simultaneously dropped frame rate on mid-range devices.
            </p>
            <p className="text-zinc-400 text-sm mt-3 font-medium">
              Solution: serialised animations with <code>AnimatePresence mode=&quot;wait&quot;</code> and
              auto-expanded the recommended plan on mobile to cut concurrent animation work.
            </p>
          </div>
        </div>
      </StudySection>

      <StudySection label="Impact">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            ["~60% ↓", "LLM cost — rule-first intent routing"],
            ["<200ms", "Response on structured journey steps"],
            ["58 → 91", "Lighthouse across the broader platform"],
          ].map(([val, label]) => (
            <div key={label} className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-emerald-50 dark:bg-white/[0.03] px-5 py-6 text-center">
              <p className="text-2xl font-bold text-emerald-400">{val}</p>
              <p className="text-sm text-zinc-500 mt-2">{label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-zinc-500 text-sm">
          The conversational journey replaced a long multi-screen flow with a single guided
          conversation.
        </p>
      </StudySection>

      <StudySection label="Tech Stack">
        <p className="text-sm">
          Next.js · React · TypeScript
        </p>
      </StudySection>

    </CaseStudyLayout>
  );
}
