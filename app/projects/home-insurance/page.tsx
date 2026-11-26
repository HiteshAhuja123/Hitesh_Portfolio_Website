import type { Metadata } from "next";
import { CaseStudyLayout, StudySection } from "@/components/case-study/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Home Insurance Platform",
  description:
    "Angular home-insurance purchase journey at ICICI Lombard — purchase journey frontend.",
};

export default function HomeInsuranceCaseStudyPage() {
  return (
    <CaseStudyLayout title="Home Insurance Platform">

      <StudySection label="Overview">
        <p>
          A digital home-insurance platform at ICICI Lombard that takes a customer from property details
          to an issued policy online — quote generation, coverage customisation, add-on selection, KYC,
          payment and policy issuance. I worked primarily on the Angular frontend and its integration
          with the backend APIs.
        </p>
      </StudySection>

      <StudySection label="Problem / Context">
        <p>
          Home insurance traditionally meant paperwork, agent back-and-forth and opaque pricing. The
          platform needed to make the full purchase self-service while keeping compliance
          and premium accuracy intact.
        </p>
      </StudySection>

      <StudySection label="My Contribution">
        <ul className="list-disc space-y-2 pl-5 marker:text-zinc-500">
          <li>Built parts of the Angular purchase flow — reactive forms, step navigation and RxJS-driven state</li>
          <li>Integrated premium calculation and add-on selection with backend services</li>
          <li>Worked on KYC, payment and policy issuance flows on the client</li>
          <li>Delivered around 7–8 business-driven change requests across insurance products, mostly frontend work</li>
        </ul>
        <p className="mt-4 text-zinc-500 text-sm">
          The backend services were owned by the backend team.
        </p>
      </StudySection>

      <StudySection label="Impact">
        <ul className="list-disc space-y-2 pl-5 marker:text-zinc-500">
          <li>Full quote-to-policy purchase available self-service online</li>
          <li>~7–8 business-driven CRs shipped across insurance products</li>
        </ul>
      </StudySection>

      <StudySection label="Tech Stack">
        <p className="text-sm">
          Angular · TypeScript · RxJS
        </p>
      </StudySection>

    </CaseStudyLayout>
  );
}
