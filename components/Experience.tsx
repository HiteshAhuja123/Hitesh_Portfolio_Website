"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EDUCATION, EXPERIENCE_ROLES } from "@/lib/portfolioData";
import { EASE_SMOOTH, Reveal } from "@/components/ui/MotionPrimitives";

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="experience" className="py-16 sm:py-22">
      <div className="mx-auto max-w-[960px] border-t border-[var(--border-hairline)] px-5 pt-14 sm:px-8 sm:pt-18">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Left Column */}
          <Reveal className="md:col-span-4">
            <h2 className="text-[clamp(1.45rem,2.6vw,1.85rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--ink-primary)]">
              Experience
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              Where I&apos;ve been building production web products.
            </p>
          </Reveal>

          {/* Right Column — Compact Expandable Rows */}
          <div className="md:col-span-8">
            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {EXPERIENCE_ROLES.map((job, idx) => {
                const isOpen = expandedId === job.id;
                return (
                  <Reveal key={job.id} delay={0.05 * idx}>
                    <div className="py-5">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                              {job.role}
                            </h3>
                            {job.current && (
                              <span className="rounded-full bg-[var(--bg-tint)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-blue-ink)]">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[14px] text-[var(--ink-secondary)]">
                            {job.company}
                          </p>
                        </div>

                        <div className="font-mono text-[12px] text-[var(--ink-muted)] sm:text-right">
                          {job.period} · {job.location}
                        </div>
                      </div>

                      <p className="mt-3 text-[14px] leading-[1.68] text-[var(--ink-muted)]">
                        {job.summary}
                      </p>

                      {/* Expandable Responsibility Details */}
                      <button
                        type="button"
                        onClick={() => toggle(job.id)}
                        aria-expanded={isOpen}
                        className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-blue-ink)] transition-colors hover:text-[var(--ink-primary)]"
                      >
                        <span>{isOpen ? "Hide details" : "More details"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                            className="overflow-hidden"
                          >
                            <ul className="mt-3.5 space-y-2 border-l-2 border-[var(--accent-ice)] pl-4">
                              {job.bullets.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]"
                                >
                                  {bullet}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            {/* Quiet One-Line Education Note */}
            <Reveal delay={0.1} className="mt-6 flex flex-col justify-between gap-1 text-[13.5px] sm:flex-row sm:items-baseline">
              <div>
                <span className="font-medium text-[var(--ink-primary)]">{EDUCATION.degree}</span>
                <span className="text-[var(--ink-muted)]"> · {EDUCATION.institution}</span>
              </div>
              <span className="font-mono text-[12px] text-[var(--ink-muted)]">
                {EDUCATION.period} · {EDUCATION.score}
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
