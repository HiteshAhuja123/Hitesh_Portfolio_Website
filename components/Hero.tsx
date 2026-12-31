"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Download,
  Gauge,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SITE_LINKS } from "@/lib/portfolioData";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";

type WorkspaceMode = "frontend" | "ai" | "fullstack";

const WORKSPACE_MODES: {
  id: WorkspaceMode;
  label: string;
  headline: string;
  caption: string;
  metricValue: string;
  metricLabel: string;
  pills: string[];
  accentBg: string;
  accentText: string;
}[] = [
  {
    id: "frontend",
    label: "Frontend",
    headline: "Fast, tactile interfaces",
    caption: "Mobile-first journeys tuned for Lighthouse performance and smooth interaction.",
    metricValue: "58 → 91",
    metricLabel: "Lighthouse score uplift",
    pills: ["Next.js", "React", "Angular", "TypeScript"],
    accentBg: "bg-[#EEF4FF]",
    accentText: "text-[#495EEB]",
  },
  {
    id: "ai",
    label: "AI Products",
    headline: "Conversational & agentic UX",
    caption: "Guided AI purchase journeys and tool-calling assistants built for real users.",
    metricValue: "~60%",
    metricLabel: "LLM cost reduction",
    pills: ["LLM Integration", "SSE", "Spring AI", "AI Agents"],
    accentBg: "bg-[#F2EEFF]",
    accentText: "text-[#6852D6]",
  },
  {
    id: "fullstack",
    label: "Full Stack",
    headline: "End-to-end shipped systems",
    caption: "From clean UI architecture and API contracts through transactional backends.",
    metricValue: "10K+",
    metricLabel: "Daily API requests",
    pills: ["REST APIs", "Spring Boot", "Node.js", "PostgreSQL"],
    accentBg: "bg-[#FFF0ED]",
    accentText: "text-[#C64D39]",
  },
];

export default function Hero() {
  const [mode, setMode] = useState<WorkspaceMode>("frontend");
  const activeMode = WORKSPACE_MODES.find((m) => m.id === mode) ?? WORKSPACE_MODES[0];

  return (
    <section className="hero-mesh relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      {/* Subtle bottom fade into Porcelain ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[var(--bg-canvas)]"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Editorial Identity & Actions */}
          <div className="lg:col-span-7">
            {/* Status + Location Pills */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-[var(--ink-primary)] shadow-[var(--shadow-xs)] backdrop-blur-md">
                <span className="coral-pulse h-2 w-2 rounded-full bg-[var(--accent-coral)]" />
                Open to opportunities
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-white/70 px-3 py-1.5 text-[12px] font-medium text-[var(--ink-muted)] backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-blue-ink)]" />
                {SITE_LINKS.location}
              </span>
            </motion.div>

            {/* Name & Title Lockup */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1"
            >
              <span className="text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--ink-primary)]">
                {SITE_LINKS.name}
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--accent-blue)]" />
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-blue-ink)]">
                {SITE_LINKS.role}
              </span>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_EDITORIAL }}
              className="mt-4 text-[clamp(2.5rem,5.8vw,4.45rem)] font-bold leading-[1.03] tracking-[-0.042em] text-[var(--ink-primary)]"
            >
              I build digital experiences that{" "}
              <span className="bg-gradient-to-r from-[#3F53E3] via-[#7185FF] to-[#9B82F3] bg-clip-text text-transparent">
                actually ship.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-[560px] text-[16px] leading-[1.72] text-[var(--ink-secondary)] sm:text-[17.5px]"
            >
              Full Stack Software Engineer working across frontend engineering, backend systems and
              AI-powered products. I enjoy turning complex ideas into reliable, thoughtful digital
              experiences.
            </motion.p>

            {/* Primary CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--surface-ink)] px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] text-white shadow-[0_12px_28px_-10px_rgba(17,21,34,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--accent-blue-ink)] hover:shadow-[var(--shadow-pill-blue)] active:scale-[0.98]"
              >
                View Selected Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--border-default)] bg-white/85 px-6 py-3 text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink-primary)] shadow-[var(--shadow-xs)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-blue)]/40 hover:bg-white active:scale-[0.98]"
              >
                Let&apos;s Connect
              </a>

              <a
                href={SITE_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#DCE8FF] bg-[#EEF4FF] px-5 py-3 text-[14px] font-semibold tracking-[-0.01em] text-[var(--accent-blue-ink)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DCE8FF]/80 active:scale-[0.98]"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </motion.div>

            {/* Social Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <span className="mr-1 text-[12px] font-medium text-[var(--ink-muted)]">
                Find me on
              </span>
              {[
                { label: "LinkedIn", href: SITE_LINKS.linkedin },
                { label: "GitLab", href: SITE_LINKS.gitlab },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-white/75 px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--ink-secondary)] transition-all hover:border-[var(--accent-blue)]/35 hover:bg-white hover:text-[var(--ink-primary)]"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Interactive Apple-Inspired Layered Workspace Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
            className="relative lg:col-span-5"
          >
            {/* Soft ambient glow behind panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[44px] bg-gradient-to-tr from-[#7185FF]/18 via-[#B8A5FF]/22 to-[#FF9B89]/18 blur-2xl"
            />

            <div className="glass-panel relative rounded-[34px] p-5 sm:p-6">
              {/* Top Profile Strip */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-gradient-to-br from-[#111522] via-[#273056] to-[#495EEB] text-[14px] font-bold tracking-tight text-white shadow-sm">
                    HA
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
                      Hitesh Ahuja
                    </div>
                    <div className="text-[12px] text-[var(--ink-muted)]">
                      ICICI Lombard · 1.5+ yrs
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-[#EEF4FF] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-blue-ink)]">
                  2026
                </span>
              </div>

              {/* iOS-Style Segmented Control */}
              <div
                role="tablist"
                aria-label="Engineering focus preview"
                className="mt-5 grid grid-cols-3 gap-1 rounded-[18px] bg-[var(--bg-subtle)]/90 p-1"
              >
                {WORKSPACE_MODES.map((item) => {
                  const selected = item.id === mode;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setMode(item.id)}
                      className={`relative rounded-[14px] py-2 text-[12px] font-semibold transition-colors ${
                        selected
                          ? "text-[var(--ink-primary)]"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="hero-workspace-tab"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-[14px] bg-white shadow-[0_2px_8px_rgba(17,21,34,0.08)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Focus Preview Surface */}
              <div className="mt-4 min-h-[202px] rounded-[24px] border border-[var(--border-subtle)] bg-white/95 p-5 shadow-[var(--shadow-xs)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${activeMode.accentBg} ${activeMode.accentText}`}
                        >
                          {activeMode.id === "frontend" && <Gauge className="h-3 w-3" />}
                          {activeMode.id === "ai" && <Sparkles className="h-3 w-3" />}
                          {activeMode.id === "fullstack" && <Layers className="h-3 w-3" />}
                          {activeMode.label}
                        </span>
                        <h2 className="mt-3 text-[18px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                          {activeMode.headline}
                        </h2>
                        <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-muted)]">
                          {activeMode.caption}
                        </p>
                      </div>
                    </div>

                    {/* Metric Highlight + Stack Chips */}
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-mono text-[20px] font-bold tracking-tight text-[var(--ink-primary)]">
                          {activeMode.metricValue}
                        </span>
                        <span className="text-[11.5px] font-medium text-[var(--ink-muted)]">
                          {activeMode.metricLabel}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {activeMode.pills.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[10px] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Mini Bento Strip */}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-[20px] bg-[#EEF4FF]/90 p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--accent-blue-ink)]">
                    <Code2 className="h-3.5 w-3.5" />
                    Shipped
                  </div>
                  <div className="mt-1 text-[18px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    6 Products
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)]">
                    Enterprise, client &amp; AI
                  </div>
                </div>

                <div className="rounded-[20px] bg-[#111522] p-3.5 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#B8A5FF]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Performance
                  </div>
                  <div className="mt-1 font-mono text-[18px] font-bold tracking-[-0.02em] text-[#DCE8FF]">
                    91 Score
                  </div>
                  <div className="text-[11px] text-[#A6AEC7]">Lighthouse verified</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
