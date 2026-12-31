import type { Metadata } from "next";
import {
  CaseStudyLayout,
  StudyList,
  StudySection,
} from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Home Insurance Platform",
  description:
    "Angular home-insurance purchase journey at ICICI Lombard — purchase journey frontend.",
};

export default function HomeInsuranceCaseStudyPage() {
  return (
    <CaseStudyLayout
      slug="home-insurance"
      category="Selected Work · 04"
      title="Home Insurance Platform"
      subtitle="Self-service digital home-insurance purchase journey taking customers from property details and coverage customisation through policy issuance."
      role="Frontend Engineer"
      timeline="ICICI Lombard"
      stack={["Angular", "TypeScript", "RxJS"]}
      artwork="home"
    >
      <StudySection label="Overview">
        <p>
          A digital home-insurance platform at ICICI Lombard that takes a customer from property
          details to an issued policy online — quote generation, coverage customisation, add-on
          selection, KYC, payment and policy issuance. I worked primarily on the Angular frontend
          and its integration with backend APIs.
        </p>
      </StudySection>

      <StudySection label="Problem & Context">
        <p>
          Home insurance traditionally meant paperwork, agent back-and-forth and opaque pricing. The
          platform needed to make the full purchase self-service while keeping compliance and
          premium accuracy intact.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <StudyList
          items={[
            "Built parts of the Angular purchase flow — reactive forms, step navigation and RxJS-driven state",
            "Integrated premium calculation and add-on selection with backend services",
            "Worked on KYC, payment and policy issuance flows on the client",
            "Delivered around 7–8 business-driven change requests across insurance products, primarily frontend work",
          ]}
        />
        <p className="mt-4 text-[13.5px] text-[var(--ink-muted)]">
          The backend services were owned by the backend team.
        </p>
      </StudySection>

      <StudySection label="Impact">
        <StudyList
          items={[
            "Full quote-to-policy home insurance purchase available self-service online",
            "~7–8 business-driven change requests shipped across insurance products",
          ]}
        />
      </StudySection>
    </CaseStudyLayout>
  );
}
