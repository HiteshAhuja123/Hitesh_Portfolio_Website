import type { Metadata } from "next";
import { CaseStudyLayout, StudySection } from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Travel Insurance Campaign Platform",
  description:
    "Internship project at ICICI Lombard — a mobile-first Next.js 14 travel-insurance campaign landing journey with a 6-step quote flow, focused on Lighthouse and frontend performance.",
};

export default function IciciLombardCaseStudyPage() {
  return (
    <CaseStudyLayout title="Travel Insurance Campaign Landing Platform">

      <StudySection label="Overview">
        <p>
          A mobile-first web application built at ICICI Lombard that serves as the landing destination
          for YouTube and Instagram travel-insurance campaigns. Users arrive from an ad and move through
          a <strong>6-step quote flow</strong> — destination, travel dates, travellers, health
          information, DOB and mobile number — before being handed to a quote comparison page.
        </p>
        <p className="mt-4 text-zinc-500">
          This was my primary internship project. I owned requirement-gathering and the implementation
          of the quote flow, with frontend performance and Lighthouse as the explicit objective.
        </p>
      </StudySection>

      <StudySection label="Problem / Context">
        <p>
          The existing journey was desktop-first and form-heavy, and most users arriving from paid
          social campaigns dropped off before generating a quote. For a campaign-driven product, load
          time and every extra field are a direct cost, so the brief was a fast, single-page guided
          experience built for mobile.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <ul className="list-disc space-y-2 pl-5 marker:text-zinc-500">
          <li>Gathered requirements and built the 6-step progressive quote flow end to end</li>
          <li>Focused on frontend performance and Lighthouse — the main objective set for the project</li>
          <li>Implemented conditional step logic so steps render based on earlier answers</li>
          <li>Added GA4 / GTM events across key interactions to track progression and drop-offs</li>
          <li>Set up deployment on AWS EC2 through Jenkins</li>
        </ul>
      </StudySection>

      <StudySection label="Impact">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[
            ["5 min → 2.5 min", "Time-to-quote"],
            ["10K+", "Daily API requests handled"],
            ["AWS EC2 · Jenkins", "Deployment pipeline"],
          ].map(([val, label]) => (
            <div key={label} className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-emerald-50 dark:bg-white/[0.03] px-4 py-5 text-center">
              <p className="text-lg font-bold text-emerald-400">{val}</p>
              <p className="text-xs text-zinc-500 mt-2">{label}</p>
            </div>
          ))}
        </div>
      </StudySection>

      <StudySection label="Tech Stack">
        <p className="text-sm">
          Next.js · React · TypeScript · GA4 / GTM
        </p>
      </StudySection>

    </CaseStudyLayout>
  );
}
