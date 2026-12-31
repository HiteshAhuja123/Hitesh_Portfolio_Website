"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { freelanceProjects } from "@/lib/freelanceProjects";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export default function Freelance() {
  return (
    <section id="freelance" className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="ink-mesh relative overflow-hidden rounded-[34px] p-6 text-[var(--ink-on-dark)] shadow-[var(--shadow-panel)] sm:rounded-[44px] sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeader
                dark
                eyebrow="Personal & Freelance"
                title="Built outside"
                highlight="the day job."
                subtitle="Independent full-stack engineering explorations alongside end-to-end digital products shipped for real business clients."
              />
            </Reveal>

            <Reveal delay={0.08} className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8A5FF]/30 bg-[#B8A5FF]/15 px-3.5 py-1.5 text-[12px] font-medium text-[#E5DCFF]">
                <Sparkles className="h-3.5 w-3.5 text-[#B8A5FF]" />
                Personal Project
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF9B89]/30 bg-[#FF9B89]/15 px-3.5 py-1.5 text-[12px] font-medium text-[#FFD9D1]">
                <Briefcase className="h-3.5 w-3.5 text-[#FF9B89]" />
                Freelance Client Work
              </span>
            </Reveal>
          </div>

          {/* 2-Column Showcase Cards */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {freelanceProjects.map((project, index) => {
              const isPersonal = project.kind === "Personal Project";
              const cardContent = (
                <>
                  {/* Optimized Screenshot Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-white/10 bg-[#111522]">
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        quality={85}
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111522]/75 via-[#111522]/20 to-transparent" />

                    {/* Top-left Kind Pill */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                          isPersonal
                            ? "border border-[#B8A5FF]/40 bg-[#111522]/80 text-[#E5DCFF]"
                            : "border border-[#FF9B89]/40 bg-[#111522]/80 text-[#FFD9D1]"
                        }`}
                      >
                        {isPersonal ? (
                          <Sparkles className="h-3 w-3 text-[#B8A5FF]" />
                        ) : (
                          <Briefcase className="h-3 w-3 text-[#FF9B89]" />
                        )}
                        {project.kind}
                      </span>
                    </div>

                    <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-[#111522]/75 px-2.5 py-1 font-mono text-[11px] font-medium text-[#DCE8FF] backdrop-blur-md">
                      {project.year}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between px-1 pt-5 pb-1 sm:px-2">
                    <div>
                      <div className="font-mono text-[11.5px] text-[#A6AEC7]">
                        {project.client}
                      </div>
                      <h3 className="mt-1.5 text-[21px] font-semibold leading-[1.25] tracking-[-0.025em] text-white transition-colors group-hover:text-[#DCE8FF] sm:text-[23px]">
                        {project.name}
                      </h3>

                      <p className="mt-2.5 text-[14px] leading-[1.7] text-[#B4BCD4]">
                        {project.description}
                      </p>

                      {/* Key Highlights */}
                      <ul className="mt-4 space-y-2">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] text-[#DCE8FF]/90"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isPersonal ? "text-[#B8A5FF]" : "text-[#FF9B89]"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Footer */}
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] font-medium text-[#DCE8FF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.caseStudyHref && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#111522] transition-all duration-300 group-hover:bg-[#DCE8FF]">
                          Case study
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      )}
                    </div>
                  </div>
                </>
              );

              return (
                <Reveal key={project.name} delay={0.08 * index} className="h-full">
                  {project.caseStudyHref ? (
                    <Link
                      href={project.caseStudyHref}
                      className="card-dark group flex h-full flex-col rounded-[32px] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5"
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    <div className="card-dark group flex h-full flex-col rounded-[32px] p-4 sm:p-5">
                      {cardContent}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>

          {/* Collaborative CTA Strip */}
          <Reveal delay={0.14} className="mt-6">
            <a
              href="#contact"
              className="group flex flex-col items-start justify-between gap-4 rounded-[26px] border border-white/12 bg-white/[0.05] p-6 backdrop-blur-md transition-all duration-300 hover:border-[#7185FF]/45 hover:bg-white/[0.08] sm:flex-row sm:items-center sm:px-8"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#B8A5FF]">
                  Freelance &amp; Collaborations
                </div>
                <div className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-white sm:text-[20px]">
                  Have a product idea or business site in mind?{" "}
                  <span className="text-[#FF9B89]">Let&apos;s build it.</span>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#7185FF] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[var(--shadow-pill-blue)] transition-all duration-300 group-hover:bg-[#8798FF]">
                Start a conversation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
