"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { CORE_STACK, FULL_TOOLKIT_GROUPS } from "@/lib/portfolioData";
import { EASE_SMOOTH, Reveal } from "@/components/ui/MotionPrimitives";
import { TechIcon } from "@/components/ui/TechIcons";

export default function Skills() {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="skills" className="py-16 sm:py-22">
      <div className="mx-auto max-w-[960px] border-t border-[var(--border-hairline)] px-5 pt-14 sm:px-8 sm:pt-18">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Left Column */}
          <Reveal className="md:col-span-4">
            <h2 className="text-[clamp(1.45rem,2.6vw,1.85rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--ink-primary)]">
              Tools &amp; interests
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              The stack I spend most of my time with across frontend interfaces, backend services,
              and AI-powered applications.
            </p>
          </Reveal>

          {/* Right Column — Restrained Recognizable Icon Grid */}
          <Reveal delay={0.06} className="md:col-span-8">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {CORE_STACK.map((item) => (
                <div
                  key={item.label}
                  className="group flex items-center gap-3 rounded-[14px] border border-[var(--border-hairline)] bg-white px-3.5 py-3 shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-accent)] hover:bg-[var(--bg-tint)]/45"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors group-hover:bg-white group-hover:text-[var(--accent-blue-ink)]">
                    <TechIcon id={item.icon} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-medium text-[var(--ink-primary)]">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[var(--ink-subtle)]">{item.area}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quiet Expandable Complete Toolkit */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-blue-ink)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>{showAll ? "Hide full toolkit" : "View full toolkit"}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    showAll ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {showAll && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-4 rounded-[18px] border border-[var(--border-hairline)] bg-white p-5">
                      {FULL_TOOLKIT_GROUPS.map((group) => (
                        <div key={group.label}>
                          <div className="text-[12px] font-medium text-[var(--ink-primary)]">
                            {group.label}
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {group.items.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full bg-[var(--bg-canvas)] px-2.5 py-1 text-[12px] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
