"use client";

import { BookOpen, Compass, Layers, PenTool } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

const PERSONAL_NOTES = [
  {
    icon: PenTool,
    label: "Good design & engineering",
    note: "Caring about clarity, responsiveness, and small details people feel.",
  },
  {
    icon: Compass,
    label: "How systems work",
    note: "Enjoying the process of observing how products hold together beneath the UI.",
  },
  {
    icon: BookOpen,
    label: "Writing & reflecting",
    note: "Putting thoughts into words to understand problems more clearly.",
  },
  {
    icon: Layers,
    label: "Varied builds",
    note: "Moving comfortably between client sites, enterprise flows, and side projects.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-22">
      <div className="mx-auto max-w-[960px] border-t border-[var(--border-hairline)] px-5 pt-14 sm:px-8 sm:pt-18">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Left Column — Calm Human Section Title */}
          <Reveal className="md:col-span-4">
            <h2 className="text-[clamp(1.45rem,2.6vw,1.85rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--ink-primary)]">
              A little about me
            </h2>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              Software engineer based in Mumbai, drawn to thoughtful web products.
            </p>
          </Reveal>

          {/* Right Column — Short, Natural Story */}
          <Reveal delay={0.06} className="md:col-span-8">
            <div className="space-y-4 text-[15.5px] leading-[1.78] text-[var(--ink-secondary)]">
              <p>
                I enjoy building things — taking an idea and shaping it into something clean,
                dependable, and pleasant to use. Right now I work as a Full Stack Software Engineer
                at{" "}
                <span className="font-medium text-[var(--ink-primary)]">ICICI Lombard</span>,
                working mostly across frontend experiences, API integrations, and AI-assisted
                journeys.
              </p>
              <p className="text-[var(--ink-muted)]">
                Beyond day-to-day shipping, I like observing how well-made products and systems work,
                exploring new technologies as they evolve, and taking time to write and reflect on
                what I learn. I enjoy working on different kinds of projects — from conversational
                web interfaces to full-stack apps and client websites built from scratch.
              </p>
            </div>

            {/* Quiet Understated Personal Annotations */}
            <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-[var(--border-hairline)] pt-7 sm:grid-cols-2">
              {PERSONAL_NOTES.map(({ icon: Icon, label, note }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--bg-tint)] text-[var(--accent-blue-ink)]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="text-[14px] font-medium tracking-[-0.01em] text-[var(--ink-primary)]">
                      {label}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-[1.6] text-[var(--ink-muted)]">
                      {note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
