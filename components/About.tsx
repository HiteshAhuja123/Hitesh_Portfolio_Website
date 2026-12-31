"use client";

import {
  Gauge,
  Layers,
  Layout,
  Plug,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CAPABILITIES, METRICS, type AccentTone, type CapabilityItem } from "@/lib/portfolioData";
import { AnimatedCounter, Reveal, SectionHeader } from "@/components/ui/MotionPrimitives";

const TONE_STYLES: Record<
  AccentTone,
  { badgeBg: string; badgeText: string; topAccent: string }
> = {
  blue: {
    badgeBg: "bg-[#EEF4FF]",
    badgeText: "text-[#495EEB]",
    topAccent: "bg-[#7185FF]",
  },
  lavender: {
    badgeBg: "bg-[#F2EEFF]",
    badgeText: "text-[#6852D6]",
    topAccent: "bg-[#B8A5FF]",
  },
  coral: {
    badgeBg: "bg-[#FFF0ED]",
    badgeText: "text-[#C64D39]",
    topAccent: "bg-[#FF9B89]",
  },
  ice: {
    badgeBg: "bg-[#DCE8FF]/85",
    badgeText: "text-[#374BD4]",
    topAccent: "bg-[#7185FF]",
  },
};

function CapabilityIcon({ name }: { name: CapabilityItem["icon"] }) {
  switch (name) {
    case "layout":
      return <Layout className="h-[18px] w-[18px]" />;
    case "layers":
      return <Layers className="h-[18px] w-[18px]" />;
    case "plug":
      return <Plug className="h-[18px] w-[18px]" />;
    case "sparkles":
      return <Sparkles className="h-[18px] w-[18px]" />;
    case "gauge":
      return <Gauge className="h-[18px] w-[18px]" />;
    case "shield":
      return <ShieldCheck className="h-[18px] w-[18px]" />;
  }
}

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Top Bento Row: Narrative + 4 Animated Metric Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Narrative Card */}
          <Reveal className="card-elevated flex flex-col justify-between rounded-[32px] p-7 sm:p-9 lg:col-span-6">
            <div>
              <SectionHeader
                eyebrow="About"
                title="I build things that"
                highlight="actually ship."
              />

              <p className="mt-6 text-[15.5px] leading-[1.75] text-[var(--ink-secondary)]">
                Full Stack Software Engineer at{" "}
                <strong className="font-semibold text-[var(--ink-primary)]">
                  ICICI Lombard General Insurance
                </strong>
                , building customer-facing insurance products — a conversational AI purchase
                journey, a healthcare marketplace, and Next.js / Angular purchase flows — from the
                frontend through to API integration.
              </p>

              <p className="mt-4 text-[15px] leading-[1.75] text-[var(--ink-muted)]">
                I work primarily on the frontend and full-stack product layer: Next.js, React,
                Angular and TypeScript, backed by REST APIs. I care deeply about performance, clean
                API contracts and thoughtful digital systems that hold up in production.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-5">
              {["Product-Minded", "Frontend-to-API", "Performance-Driven"].map((pill) => (
                <span
                  key={pill}
                  className="rounded-full bg-[var(--bg-canvas)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--ink-secondary)]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </Reveal>

          {/* Animated Metrics Bento Grid */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {METRICS.map((metric, index) => {
              const tone = TONE_STYLES[metric.tone];
              return (
                <Reveal
                  key={metric.label}
                  delay={0.06 * (index + 1)}
                  className="card-elevated flex flex-col justify-between rounded-[28px] p-5 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`h-2 w-7 rounded-full ${tone.topAccent}`} />
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${tone.badgeBg} ${tone.badgeText}`}
                    >
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-6">
                    <div className="text-[clamp(2rem,4.2vw,3.1rem)] font-bold leading-none tracking-[-0.04em] text-[var(--ink-primary)]">
                      <AnimatedCounter
                        value={metric.value}
                        decimals={metric.decimals ?? 0}
                        suffix={metric.suffix}
                      />
                    </div>
                    <div className="mt-2.5 text-[14px] font-semibold tracking-[-0.01em] text-[var(--ink-primary)]">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-[12.5px] leading-[1.5] text-[var(--ink-muted)]">
                      {metric.detail}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Supporting Capabilities Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, index) => {
            const tone = TONE_STYLES[cap.tone];
            return (
              <Reveal
                key={cap.title}
                delay={0.04 * (index + 1)}
                className="card-elevated group rounded-[26px] p-6"
              >
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-[14px] transition-transform duration-300 group-hover:scale-105 ${tone.badgeBg} ${tone.badgeText}`}
                >
                  <CapabilityIcon name={cap.icon} />
                </div>
                <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.65] text-[var(--ink-muted)]">
                  {cap.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
