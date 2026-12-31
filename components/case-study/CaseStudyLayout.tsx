"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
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
  const current = currentIndex >= 0 ? CASE_STUDIES[currentIndex] : null;
  const prev = currentIndex > 0 ? CASE_STUDIES[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < CASE_STUDIES.length - 1
      ? CASE_STUDIES[currentIndex + 1]
      : null;

  const backHref = current?.backHref ?? "/#projects";
  const backLabel = current?.backLabel ?? "Selected Work";

  return (
    <main id="main-content" className="min-h-screen bg-[var(--bg-canvas)] pb-20">
      {/* Subtle Top Mesh Header */}
      <div className="hero-mesh pt-28 pb-10 sm:pt-36 sm:pb-12">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Link
            href={backHref}
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white/85 px-4 py-2 text-[13px] font-medium text-[var(--ink-secondary)] shadow-[var(--shadow-xs)] backdrop-blur-md transition-all hover:-translate-x-0.5 hover:border-[var(--accent-blue)]/35 hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-blue-ink)] transition-transform group-hover:-translate-x-0.5" />
            Back to {backLabel}
          </Link>

          {/* Hero Card */}
          <div className="card-elevated mt-6 rounded-[34px] p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-[#EEF4FF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#495EEB]">
                {category}
              </span>
              {role && (
                <span className="rounded-full bg-[var(--bg-canvas)] px-3 py-1 text-[12px] font-medium text-[var(--ink-muted)]">
                  {role}
                </span>
              )}
              {timeline && (
                <span className="rounded-full bg-[var(--bg-canvas)] px-3 py-1 font-mono text-[11.5px] font-medium text-[var(--ink-muted)]">
                  {timeline}
                </span>
              )}
            </div>

            <h1 className="mt-4 text-[clamp(1.9rem,4.6vw,3.1rem)] font-bold leading-[1.09] tracking-[-0.035em] text-[var(--ink-primary)]">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-3.5 max-w-2xl text-[15.5px] leading-[1.7] text-[var(--ink-secondary)] sm:text-[16.5px]">
                {subtitle}
              </p>
            )}

            {stack && stack.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-[11.5px] font-medium text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Visual Banner */}
            {artwork && (
              <div className="mt-7">
                <ProjectArtwork variant={artwork} />
              </div>
            )}

            {image && (
              <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[#111522]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 820px"
                  quality={88}
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Case Study Sections */}
      <div className="mx-auto max-w-[900px] space-y-5 px-5 sm:px-8">
        {children}

        {/* Prev / Next Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2"
        >
          {prev ? (
            <Link
              href={prev.href}
              className="card-elevated group flex flex-col justify-between rounded-[26px] p-5 transition-transform hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-blue-ink)] transition-transform group-hover:-translate-x-0.5" />
                Previous
              </span>
              <span className="mt-2 text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)] group-hover:text-[var(--accent-blue-ink)]">
                {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={next.href}
              className="card-elevated group flex flex-col items-end justify-between rounded-[26px] p-5 text-right transition-transform hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                Next
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-blue-ink)] transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)] group-hover:text-[var(--accent-blue-ink)]">
                {next.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/#contact"
              className="card-elevated group flex flex-col items-end justify-between rounded-[26px] bg-[var(--surface-ink)] p-5 text-right text-white transition-transform hover:-translate-y-0.5"
            >
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#B8A5FF]">
                Get in touch
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 text-[15.5px] font-semibold tracking-[-0.015em] text-white">
                Let&apos;s build something great →
              </span>
            </Link>
          )}
        </nav>
      </div>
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
    <section className="card-elevated rounded-[28px] p-6 sm:p-8">
      <div className="flex items-center gap-2.5">
        <span className="h-2 w-2 rounded-full bg-[var(--accent-blue)]" />
        <h2 className="text-[18px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[20px]">
          {label}
        </h2>
      </div>
      <div className="mt-4 text-[15px] leading-[1.75] text-[var(--ink-secondary)]">
        {children}
      </div>
    </section>
  );
}

export function StudyList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-blue-ink)]" />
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
  const toneClass = {
    blue: "bg-[#EEF4FF] text-[#495EEB] border-[#DCE8FF]",
    lavender: "bg-[#F2EEFF] text-[#6852D6] border-[#E4DBFF]",
    coral: "bg-[#FFF0ED] text-[#C64D39] border-[#FFDCD4]",
  };

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
      {items.map((item, idx) => {
        const tone = item.tone ?? (idx % 3 === 0 ? "blue" : idx % 3 === 1 ? "lavender" : "coral");
        return (
          <div
            key={item.label}
            className={`rounded-[22px] border px-5 py-5 text-center ${toneClass[tone]}`}
          >
            <p className="font-mono text-[22px] font-bold tracking-tight sm:text-[24px]">
              {item.value}
            </p>
            <p className="mt-1.5 text-[12.5px] font-medium text-[var(--ink-secondary)]">
              {item.label}
            </p>
          </div>
        );
      })}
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
    <div className="rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5">
      <h3 className="text-[15.5px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
        {title}
      </h3>
      <p className="mt-2 text-[14px] leading-[1.68] text-[var(--ink-muted)]">{problem}</p>
      <div className="mt-3 rounded-[14px] border border-[#DCE8FF] bg-white px-4 py-3 text-[13.5px] leading-[1.65] text-[var(--ink-secondary)]">
        <span className="font-semibold text-[var(--accent-blue-ink)]">Solution: </span>
        {solution}
      </div>
    </div>
  );
}

export function ArchBlock({ lines }: { lines: string[] }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-[22px] border border-white/10 bg-[#111522] p-5 font-mono text-[12.5px] leading-[1.7] text-[#DCE8FF] shadow-sm sm:p-6">
      {lines.map((line) => (
        <div
          key={line}
          className="border-b border-white/10 py-2 whitespace-nowrap first:pt-0 last:border-0 last:pb-0"
        >
          {line}
        </div>
      ))}
    </div>
  );
}
