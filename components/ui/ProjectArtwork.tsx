"use client";

import {
  Activity,
  Check,
  Gauge,
  Heart,
  Home,
  MessageSquare,
  Pill,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from "lucide-react";
import type { ProjectArtworkId } from "@/lib/portfolioData";

/**
 * Original, abstract Apple-inspired interface illustrations representing
 * the user-facing domain of enterprise projects — never pretending to be
 * actual production screenshots or revealing confidential internals.
 */
export function ProjectArtwork({
  variant,
  compact = false,
}: {
  variant: ProjectArtworkId;
  compact?: boolean;
}) {
  const heightClass = compact ? "h-56 sm:h-64" : "h-56 sm:h-64";

  if (variant === "chatbot") {
    return (
      <div
        aria-hidden="true"
        className={`relative ${heightClass} w-full overflow-hidden rounded-[22px] border border-white/75 bg-gradient-to-br from-[#E7EEFF] via-[#F2EEFF] to-[#FAF8FF] p-5`}
      >
        {/* Ambient orbs */}
        <div className="pointer-events-none absolute -top-10 -right-8 h-36 w-36 rounded-full bg-[#7185FF]/25 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 left-6 h-32 w-32 rounded-full bg-[#B8A5FF]/35 blur-2xl" />

        <div className="relative flex h-full flex-col justify-between gap-2.5">
          {/* Header strip */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[var(--ink-primary)] shadow-xs backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-blue-ink)]" />
              Guided Travel Assistant
            </div>
            <span className="rounded-full bg-[#111522] px-2.5 py-1 font-mono text-[10px] font-medium text-[#DCE8FF]">
              &lt;200ms
            </span>
          </div>

          {/* Abstract chat thread */}
          <div className="space-y-2">
            <div className="ml-auto w-[72%] rounded-[16px] rounded-br-[6px] bg-[#111522] px-3.5 py-2 text-[11px] text-white/95 shadow-sm">
              Europe trip · 2 travellers · 10 days
            </div>

            <div className="w-[88%] rounded-[18px] rounded-bl-[6px] border border-white/90 bg-white/88 p-3 shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink-primary)]">
                  <MessageSquare className="h-3 w-3 text-[var(--accent-blue-ink)]" />
                  Recommended Coverage
                </span>
                <span className="rounded-full bg-[#EEF4FF] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-blue-ink)]">
                  Best Match
                </span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-[12px] bg-[#F5F4F8] px-2.5 py-1.5">
                  <div className="h-1.5 w-12 rounded-full bg-[#7185FF]/55" />
                  <div className="mt-1.5 h-1.5 w-8 rounded-full bg-[#111522]/15" />
                </div>
                <div className="rounded-[12px] bg-[#EEF4FF] px-2.5 py-1.5 ring-1 ring-[#7185FF]/30">
                  <div className="h-1.5 w-14 rounded-full bg-[#495EEB]" />
                  <div className="mt-1.5 h-1.5 w-10 rounded-full bg-[#7185FF]/35" />
                </div>
              </div>
            </div>
          </div>

          {/* Journey pills */}
          <div className="flex items-center gap-1.5">
            {["Quote", "Plan", "KYC", "Policy"].map((step, idx) => (
              <span
                key={step}
                className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                  idx < 2
                    ? "bg-[#7185FF] text-white shadow-xs"
                    : "bg-white/80 text-[var(--ink-muted)]"
                }`}
              >
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "opd") {
    return (
      <div
        aria-hidden="true"
        className={`relative ${heightClass} w-full overflow-hidden rounded-[22px] border border-white/75 bg-gradient-to-br from-[#FFF1EE] via-[#F5F1FF] to-[#EEF4FF] p-5`}
      >
        <div className="pointer-events-none absolute -top-10 left-10 h-32 w-32 rounded-full bg-[#FF9B89]/30 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 right-4 h-36 w-36 rounded-full bg-[#B8A5FF]/30 blur-2xl" />

        <div className="relative flex h-full flex-col justify-between gap-2.5">
          {/* Elevate Her Highlight Banner */}
          <div className="flex items-center justify-between rounded-[18px] border border-white/90 bg-white/88 px-3.5 py-2.5 shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-[12px] bg-[#FFF0ED] text-[#C64D39]">
                <Heart className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--ink-primary)]">
                  Elevate Her
                </div>
                <div className="text-[10px] text-[var(--ink-muted)]">
                  Dedicated women&apos;s wellness hub
                </div>
              </div>
            </div>
            <span className="rounded-full bg-[#FFF0ED] px-2.5 py-0.5 text-[10px] font-semibold text-[#C64D39]">
              Care
            </span>
          </div>

          {/* Multi-vertical Service Bento */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: Stethoscope, label: "Consults", bg: "bg-[#EEF4FF]", color: "text-[#495EEB]" },
              { icon: Activity, label: "Diagnostics", bg: "bg-[#F2EEFF]", color: "text-[#6852D6]" },
              { icon: Pill, label: "Pharmacy", bg: "bg-[#FFF0ED]", color: "text-[#C64D39]" },
            ].map(({ icon: Icon, label, bg, color }) => (
              <div
                key={label}
                className="flex flex-col justify-between rounded-[16px] border border-white/85 bg-white/82 p-2.5 shadow-xs backdrop-blur-sm"
              >
                <div className={`flex h-7 w-7 items-center justify-center rounded-[10px] ${bg} ${color}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <span className="mt-2.5 truncate text-[10px] font-medium text-[var(--ink-secondary)]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Abstract progress bar */}
          <div className="flex items-center justify-between rounded-full bg-white/80 px-3 py-1.5 backdrop-blur-sm">
            <span className="text-[10px] font-medium text-[var(--ink-muted)]">
              Unified OPD Benefits
            </span>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-6 rounded-full bg-[#7185FF]" />
              <span className="h-1.5 w-4 rounded-full bg-[#B8A5FF]" />
              <span className="h-1.5 w-3 rounded-full bg-[#FF9B89]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "campaign") {
    return (
      <div
        aria-hidden="true"
        className={`relative ${heightClass} w-full overflow-hidden rounded-[22px] border border-white/75 bg-gradient-to-br from-[#DCE8FF] via-[#EEF4FF] to-[#F5F4F8] p-5`}
      >
        <div className="pointer-events-none absolute -right-6 -bottom-10 h-36 w-36 rounded-full bg-[#7185FF]/30 blur-2xl" />

        <div className="relative flex h-full items-center justify-between gap-2.5 sm:gap-3">
          {/* Sleek Mobile Flow Card */}
          <div className="flex h-full min-w-0 flex-1 flex-col justify-between rounded-[20px] border border-white/95 bg-white/90 p-3 shadow-sm backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-0.5 sm:p-3.5">
            <div>
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] font-semibold text-[var(--accent-blue-ink)]">
                  STEP 4 / 6
                </span>
                <span className="truncate text-[10px] font-medium text-[var(--ink-muted)]">
                  Mobile-First
                </span>
              </div>
              {/* 6-step bar */}
              <div className="mt-2 grid grid-cols-6 gap-1">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full ${
                      i < 4 ? "bg-[#7185FF]" : "bg-[#DCE8FF]"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="h-2 w-24 rounded-full bg-[#111522]/80" />
              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <div className="truncate rounded-[10px] bg-[#EEF4FF] px-2 py-1.5 text-[10px] font-medium text-[var(--accent-blue-ink)] ring-1 ring-[#7185FF]/25">
                  Region
                </div>
                <div className="truncate rounded-[10px] bg-[#F5F4F8] px-2 py-1.5 text-[10px] font-medium text-[var(--ink-muted)]">
                  Dates
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-[12px] bg-[#111522] px-3 py-1.5 text-[10px] font-semibold text-white">
              <span className="truncate">Quick Quote</span>
              <Zap className="h-3 w-3 shrink-0 text-[#FF9B89]" />
            </div>
          </div>

          {/* Floating Speed & Scale Tiles */}
          <div className="flex w-[40%] shrink-0 flex-col gap-2.5 sm:w-[38%]">
            <div className="rounded-[18px] border border-white/90 bg-white/88 p-3 shadow-xs backdrop-blur-md">
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[var(--ink-muted)]">
                <Gauge className="h-3.5 w-3.5 text-[var(--accent-blue-ink)]" />
                Time-to-Quote
              </div>
              <div className="mt-1 font-mono text-[15px] font-bold tracking-tight text-[var(--ink-primary)]">
                2.5 min
              </div>
              <div className="text-[10px] text-[var(--accent-blue-ink)]">50% faster</div>
            </div>

            <div className="rounded-[18px] bg-[#111522] p-3 text-white shadow-sm">
              <div className="text-[10px] text-[#A6AEC7]">Daily Volume</div>
              <div className="mt-0.5 font-mono text-[15px] font-bold text-[#DCE8FF]">
                10K+
              </div>
              <div className="text-[10px] text-[#B8A5FF]">API requests</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // variant === "home"
  return (
    <div
      aria-hidden="true"
      className={`relative ${heightClass} w-full overflow-hidden rounded-[22px] border border-white/75 bg-gradient-to-br from-[#F2EEFF] via-[#F5F4F8] to-[#FFF1EE] p-5`}
    >
      <div className="pointer-events-none absolute -top-10 right-6 h-36 w-36 rounded-full bg-[#B8A5FF]/30 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 left-4 h-32 w-32 rounded-full bg-[#FF9B89]/25 blur-2xl" />

      <div className="relative flex h-full flex-col justify-between gap-2.5">
        {/* Property Protection Header */}
        <div className="flex items-center justify-between rounded-[18px] border border-white/90 bg-white/88 px-3.5 py-2.5 shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-[12px] bg-[#F2EEFF] text-[#6852D6]">
              <Home className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-[var(--ink-primary)]">
                Home Protection Plan
              </div>
              <div className="text-[10px] text-[var(--ink-muted)]">
                Structure · Contents · Add-ons
              </div>
            </div>
          </div>
          <ShieldCheck className="h-4 w-4 text-[var(--accent-blue-ink)]" />
        </div>

        {/* Abstract Coverage Toggles */}
        <div className="space-y-2 transition-transform duration-500 group-hover:-translate-y-0.5">
          {[
            { name: "Building Structure", active: true, color: "bg-[#7185FF]" },
            { name: "Household Contents & Valuables", active: true, color: "bg-[#B8A5FF]" },
            { name: "Flexible Add-On Protection", active: false, color: "bg-[#FF9B89]" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-[14px] border border-white/85 bg-white/82 px-3 py-2 backdrop-blur-sm"
            >
              <span className="flex items-center gap-2 text-[11px] font-medium text-[var(--ink-secondary)]">
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full ${
                    item.active ? item.color + " text-white" : "bg-[#ECEAF4] text-[var(--ink-muted)]"
                  }`}
                >
                  <Check className="h-2.5 w-2.5" />
                </span>
                {item.name}
              </span>
              {/* iOS-style mini toggle visual */}
              <div
                className={`flex h-4 w-7 items-center rounded-full p-0.5 ${
                  item.active ? item.color + " justify-end" : "bg-[#E2E0EC] justify-start"
                }`}
              >
                <span className="h-3 w-3 rounded-full bg-white shadow-xs" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
