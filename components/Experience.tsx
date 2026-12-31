"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCE_ROLES } from "@/lib/portfolioData";
import { Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
      <section id="experience" className="py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Experience"
              title="Professional"
              highlight="timeline."
              subtitle="Shipping customer-facing financial and healthcare web applications at ICICI Lombard General Insurance in Mumbai."
            />
          </Reveal>

            {/* Interactive Scroll-Linked Timeline */}
            <div ref={timelineRef} className="relative mt-12 pl-6 sm:pl-10">
              {/* Background track */}
              <div
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[7px] w-[2px] rounded-full bg-[var(--border-default)] sm:left-[11px]"
              />
              {/* Scroll-linked luminous progress fill */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: prefersReduced ? 1 : lineScaleY, originY: 0 }}
                className="absolute top-3 bottom-3 left-[7px] w-[2px] rounded-full bg-gradient-to-b from-[#495EEB] via-[#7185FF] to-[#B8A5FF] sm:left-[11px]"
              />

                    <div className="space-y-6">
                      {EXPERIENCE_ROLES.map((job, index) => (
                        <Reveal key={job.period} delay={0.08 * index} className="relative">
                          {/* Timeline Node */}
                          <span
                            aria-hidden="true"
                            className={`absolute top-8 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-white sm:-left-10 sm:h-6 sm:w-6 ${job.current
                                ? "border-[#495EEB] shadow-[0_0_0_5px_rgba(113,133,255,0.16)]"
                                : "border-[#B8A5FF]"
                              }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${job.current ? "bg-[#495EEB]" : "bg-[#B8A5FF]"
                                }`}
                            />
                          </span>

                              {/* Role Card */}
                              <article className="card-elevated rounded-[30px] p-6 sm:p-8">
                                <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-start">
                                  <div className="flex items-start gap-3.5">
                                    <div
                                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${job.current
                                          ? "bg-[#EEF4FF] text-[#495EEB]"
                                          : "bg-[#F2EEFF] text-[#6852D6]"
                                        }`}
                                    >
                                      <Briefcase className="h-5 w-5" />
                                    </div>
                                    <div>
                                      <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[21px]">
                                          {job.role}
                                        </h3>
                                        {job.current && (
                                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#495EEB]">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF9B89]" />
                                            Current
                                          </span>
                                        )}
                                      </div>
                                      <p className="mt-0.5 text-[14.5px] font-medium text-[var(--ink-secondary)]">
                                        {job.company}
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-canvas)] px-3 py-1 font-mono text-[12px] font-medium text-[var(--ink-secondary)]">
                                      <Calendar className="h-3.5 w-3.5 text-[var(--accent-blue-ink)]" />
                                      {job.period}
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[12px] text-[var(--ink-muted)]">
                                      <MapPin className="h-3.5 w-3.5" />
                                      {job.location}
                                    </span>
                                  </div>
                                </div>

                                <p className="mt-5 text-[14.5px] leading-[1.68] text-[var(--ink-secondary)]">
                                  {job.summary}
                                </p>

                                <ul className="mt-4 space-y-2.5">
                                  {job.bullets.map((bullet) => (
                                    <li
                                      key={bullet}
                                      className="flex items-start gap-3 text-[14px] leading-[1.68] text-[var(--ink-muted)]"
                                    >
                                      <span
                                        className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${job.current ? "bg-[#7185FF]" : "bg-[#B8A5FF]"
                                          }`}
                                      />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>

                                <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
                                  {job.tags.map((tag) => (
                                    <span
                                      key={tag}
                                      className="rounded-[10px] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-[11.5px] font-medium text-[var(--ink-secondary)]"
                                    >
                                      {tag}
                                    </span>
                                  ))}
                                </div>
                              </article>
                            </Reveal>
            ))}
                          </div>
                        </div>

        {/* Education Bento Card */ }
                        < Reveal delay = { 0.12} className = "mt-8" >
                        <div className="card-elevated flex flex-col justify-between gap-5 rounded-[28px] bg-gradient-to-r from-white via-white to-[#EEF4FF]/75 p-6 sm:flex-row sm:items-center sm:p-8">
                          <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-[#F2EEFF] text-[#6852D6]">
                              <GraduationCap className="h-5 w-5" />
                            </div>
                            <div>
                              <div className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#6852D6]">
                                Education
                              </div>
                              <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-[19px]">
                                {EDUCATION.degree}
                              </h3>
                              <p className="mt-0.5 text-[14px] text-[var(--ink-muted)]">
                                {EDUCATION.institution}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                            <span className="rounded-full bg-[#EEF4FF] px-4 py-1.5 font-mono text-[13px] font-bold text-[#495EEB]">
                              {EDUCATION.score}
                            </span>
                            <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                              {EDUCATION.period}
                            </span>
                          </div>
                        </div>
                    </Reveal>
                  </div>
    </section>
              );
}
