"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SELECTED_PROJECTS, type AccentTone } from "@/lib/portfolioData";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";

const TONE_BADGE: Record<AccentTone, string> = {
  blue: "bg-[#EEF4FF] text-[#495EEB]",
  lavender: "bg-[#F2EEFF] text-[#6852D6]",
  coral: "bg-[#FFF0ED] text-[#C64D39]",
  ice: "bg-[#DCE8FF]/85 text-[#374BD4]",
};

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            title="Products built for"
            highlight="real users."
            subtitle="Customer-facing web applications, conversational AI journeys and high-traffic insurance platforms engineered at ICICI Lombard."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SELECTED_PROJECTS.map((project, index) => (
            <Reveal key={project.slug} delay={0.07 * (index % 2)} className="h-full">
              <Link
                href={project.href}
                className="card-elevated group flex h-full flex-col rounded-[32px] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
              >
                {/* Concentric Abstract Interface Illustration */}
                <ProjectArtwork variant={project.artwork} />

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between px-1.5 pt-5 pb-1.5 sm:px-2">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.04em] ${TONE_BADGE[project.tone]}`}
                      >
                        {project.category}
                      </span>
                      <span className="font-mono text-[12px] font-semibold text-[var(--ink-subtle)]">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[20px] font-semibold leading-[1.24] tracking-[-0.025em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue-ink)] sm:text-[22px]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[var(--ink-muted)]">
                      {project.description}
                    </p>

                    {/* Verified Outcome Chips */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.outcomes.map((outcome) => (
                        <span
                          key={outcome}
                          className="inline-flex items-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[12px] font-medium text-[var(--ink-secondary)]"
                        >
                          {outcome}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Stack + Case Study Action */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-[var(--bg-subtle)]/80 px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-ink)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-all duration-300 group-hover:bg-[var(--accent-blue-ink)]">
                      View case study
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
