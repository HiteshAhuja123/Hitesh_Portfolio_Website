"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CASE_STUDIES, type ProjectArtworkId } from "@/lib/portfolioData";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";

export function CaseStudyLayout({
  slug,
  title,
  subtitle,
  category,
  role,
  timeline,
  stack,
  artwork,
  image,
  children,
}: {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  role?: string;
  timeline?: string;
  stack?: string[];
  artwork?: ProjectArtworkId;
  image?: { src: string; alt: string };
  children: React.ReactNode;
}) {
  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const prev = currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < CASE_STUDIES.length - 1
      ? CASE_STUDIES[currentIndex + 1]
      : null;

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden pb-20">
      {/* Subtle signature ambient wash behind header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[380px] w-[380px] rounded-full blur-3xl"
        style={{ background: "var(--gradient-orb)" }}
      />

      <article className="relative mx-auto max-w-[780px] px-5 pt-28 sm:px-8 sm:pt-36">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to selected work
        </Link>

        {/* Editorial Header */}
        <header className="mt-7">
          <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
            <span className="rounded-full bg-[var(--bg-tint)] px-2.5 py-0.5 font-medium text-[var(--accent-blue-ink)]">
              {category}
            </span>
            {role && <span className="text-[var(--ink-muted)]">{role}</span>}
            {timeline && (
              <>
                <span className="text-[var(--ink-subtle)]">·</span>
                <span className="font-mono text-[12px] text-[var(--ink-muted)]">{timeline}</span>
              </>
            )}
          </div>

          <h1 className="mt-4 text-[clamp(1.9rem,4.5vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--ink-primary)]">
            {title}
          </h1>

          {subtitle && (
            <p className="mt-3.5 text-[16px] leading-[1.7] text-[var(--ink-secondary)]">
              {subtitle}
            </p>
          )}

          {stack && stack.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border-hairline)] bg-white px-3 py-1 font-mono text-[11.5px] text-[var(--ink-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Visual Preview */}
          {artwork && (
            <div className="mt-8">
              <ProjectArtwork variant={artwork} />
            </div>
          )}

          {image && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-muted)] shadow-[var(--shadow-card)]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                sizes="(max-width: 780px) 100vw, 720px"
                quality={88}
                className="object-cover object-top"
              />
            </div>
          )}
        </header>

        {/* Clean Editorial Body Sections */}
        <div className="mt-12 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {children}
        </div>

        {/* Prev / Next Case Study Links */}
        <nav
          aria-label="Case study pagination"
          className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--border-hairline)] pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              href={prev.href}
              className="surface-card surface-card-interactive group flex flex-col justify-between rounded-[18px] p-4"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <span className="mt-1.5 text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-blue-ink)]">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={next.href}
              className="surface-card surface-card-interactive group flex flex-col items-end justify-between rounded-[18px] p-4 text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-muted)]">
                Next
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-blue-ink)]">
                {next.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/#contact"
              className="surface-card surface-card-interactive group flex flex-col items-end justify-between rounded-[18px] p-4 text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--accent-blue-ink)]">
                Get in touch
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1.5 text-[15px] font-medium text-[var(--ink-primary)]">
                Say hello →
              </span>
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}

export function StudySection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-9">
      <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
        {label}
      </h2>
      <div className="mt-3.5 text-[15px] leading-[1.78] text-[var(--ink-secondary)]">
        {children}
      </div>
    </section>
  );
}

export function StudyList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function MetricGrid({
  items,
}: {
  items: { value: string; label: string; tone?: "blue" | "lavender" | "coral" }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {items.map((item, idx) => (
        <div
          key={item.label}
          className={`rounded-[16px] border border-[var(--border-hairline)] px-4 py-4 ${
            idx === 1 ? "bg-[var(--accent-lavender-soft)]/70" : "bg-white"
          }`}
        >
          <p className="font-mono text-[20px] font-semibold tracking-tight text-[var(--accent-blue-ink)]">
            {item.value}
          </p>
          <p className="mt-1 text-[13px] text-[var(--ink-muted)]">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

export function ChallengeCard({
  title,
  problem,
  solution,
}: {
  title: string;
  problem: string;
  solution: string;
}) {
  return (
    <div className="rounded-[18px] border border-[var(--border-hairline)] bg-white p-5">
      <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
        {title}
      </h3>
      <p className="mt-1.5 text-[14px] leading-[1.68] text-[var(--ink-muted)]">{problem}</p>
      <p className="mt-3 border-t border-[var(--border-hairline)] pt-3 text-[14px] leading-[1.68] text-[var(--ink-secondary)]">
        <span className="font-medium text-[var(--accent-blue-ink)]">Approach: </span>
        {solution}
      </p>
    </div>
  );
}

export function ArchBlock({ lines }: { lines: string[] }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-[18px] border border-[var(--border-hairline)] bg-[#141724] p-5 font-mono text-[12.5px] leading-[1.7] text-[#E3EAFF]">
      {lines.map((line) => (
        <div
          key={line}
          className="border-b border-white/10 py-1.5 whitespace-nowrap first:pt-0 last:border-0 last:pb-0"
        >
          {line}
        </div>
      ))}
    </div>
  );
}
