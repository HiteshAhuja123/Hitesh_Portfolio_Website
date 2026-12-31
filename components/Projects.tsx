"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolioData";
import { EASE_SMOOTH, Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";
import { TechIcon } from "@/components/ui/TechIcons";

export default function Projects() {
  const featured = PORTFOLIO_PROJECTS.filter((p) => p.featured);
  const secondary = PORTFOLIO_PROJECTS.filter((p) => !p.featured);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section id="projects" className="py-16 sm:py-22">
      <div className="mx-auto max-w-[960px] border-t border-[var(--border-hairline)] px-5 pt-14 sm:px-8 sm:pt-18">
        <Reveal>
          <SectionHeading
            title="Selected work"
            subtitle="A mix of production work at ICICI Lombard, personal full-stack builds, and freelance client projects."
          />
        </Reveal>

        {/* Featured 4 Projects — Prioritised 2-Column Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={0.05 * (index % 2)} className="h-full">
              <Link
                href={project.href}
                className="surface-card surface-card-interactive group flex h-full flex-col rounded-[22px] p-3.5 hover:-translate-y-1 sm:p-4"
              >
                {/* Visual Preview */}
                {project.image ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-muted)]">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 440px"
                      quality={85}
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                ) : project.artwork ? (
                  <ProjectArtwork variant={project.artwork} />
                ) : null}

                {/* Concise Content */}
                <div className="flex flex-1 flex-col justify-between px-1.5 pt-4 pb-1">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[17.5px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue-ink)]">
                        {project.title}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          project.kind === "Personal"
                            ? "bg-[var(--accent-lavender-soft)] text-[var(--accent-lavender-ink)]"
                            : project.kind === "Client"
                              ? "bg-[var(--bg-tint)] text-[var(--accent-blue-ink)]"
                              : "bg-[var(--bg-muted)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {project.kind}
                      </span>
                    </div>

                    <p className="mt-2 text-[14px] leading-[1.65] text-[var(--ink-muted)]">
                      {project.oneLiner}
                    </p>

                    {project.metric && (
                      <p className="mt-2.5 font-mono text-[11.5px] text-[var(--accent-blue-ink)]">
                        {project.metric}
                      </p>
                    )}
                  </div>

                  {/* Footer: Recognizable Tech Icons + View Link */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech.label}
                          title={tech.label}
                          className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]"
                        >
                          <TechIcon
                            id={tech.icon}
                            className="h-3.5 w-3.5 text-[var(--ink-secondary)]"
                          />
                          <span className="hidden sm:inline">{tech.label}</span>
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue-ink)]">
                      View
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Secondary Projects — Lower Hierarchy with Subtle Hover Preview */}
        <Reveal delay={0.1} className="mt-12">
          <div className="flex items-center justify-between pb-3">
            <h3 className="text-[14px] font-medium text-[var(--ink-muted)]">
              More production work
            </h3>
            <span className="font-mono text-[11.5px] text-[var(--ink-subtle)]">
              ICICI Lombard
            </span>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {secondary.map((project) => {
              const isHovered = hoveredSlug === project.slug;
              return (
                <Link
                  key={project.slug}
                  href={project.href}
                  onMouseEnter={() => setHoveredSlug(project.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onFocus={() => setHoveredSlug(project.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  className="group relative flex flex-col justify-between gap-3 py-5 transition-colors hover:bg-white/60 sm:flex-row sm:items-center sm:px-3 sm:-mx-3 sm:rounded-[16px]"
                >
                  <div className="min-w-0 flex-1 pr-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h4 className="text-[16px] font-medium tracking-[-0.015em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-blue-ink)]">
                        {project.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech.label}
                            title={tech.label}
                            className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-muted)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
                          >
                            <TechIcon id={tech.icon} className="h-3 w-3" />
                            <span>{tech.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 max-w-[600px] text-[13.5px] leading-[1.6] text-[var(--ink-muted)]">
                      {project.oneLiner}
                    </p>
                  </div>

                  {/* Desktop Hover Preview Thumbnail */}
                  <div className="relative flex shrink-0 items-center gap-4">
                    <AnimatePresence>
                      {isHovered && project.artwork && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 4, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: EASE_SMOOTH }}
                          className="pointer-events-none hidden shadow-[var(--shadow-popover)] md:block"
                        >
                          <ProjectArtwork variant={project.artwork} compact />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent-blue-ink)]">
                      Read case study
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
