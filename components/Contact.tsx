"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Command, Copy, Mail } from "lucide-react";
import { SITE_LINKS } from "@/lib/portfolioData";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { openCommandPalette } from "@/components/ui/CommandPalette";
import MumbaiClock from "@/components/ui/MumbaiClock";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
    } catch {
      const input = document.createElement("input");
      input.value = SITE_LINKS.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="pt-16 pb-12 sm:pt-22 sm:pb-16">
      <div className="mx-auto max-w-[960px] border-t border-[var(--border-hairline)] px-5 pt-14 sm:px-8 sm:pt-18">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] border border-[var(--border-hairline)] bg-white p-7 shadow-[var(--shadow-card)] sm:p-10">
            {/* Selective signature blue-lavender corner glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full blur-3xl"
              style={{ background: "var(--gradient-orb)" }}
            />

            <div className="relative grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="text-[clamp(1.65rem,3.4vw,2.4rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-[var(--ink-primary)]">
                  Let&apos;s build something <span className="gradient-text">thoughtful.</span>
                </h2>
                <p className="mt-3 max-w-[460px] text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                  Open to full-time roles, freelance builds, or a good conversation about frontend
                  craft, systems, and AI products.
                </p>

                {/* Direct Links */}
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] font-medium text-[var(--ink-secondary)]">
                  <a
                    href={SITE_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-blue-ink)]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
                  </a>
                  <a
                    href={SITE_LINKS.gitlab}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-blue-ink)]"
                  >
                    GitLab
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
                  </a>
                  <a
                    href={SITE_LINKS.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--accent-blue-ink)]"
                  >
                    Resume
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
                  </a>
                </div>
              </div>

              {/* Email + Copy Control */}
              <div className="flex flex-col items-stretch gap-2.5 md:col-span-5 md:items-end">
                <div className="flex w-full items-center justify-between gap-2 rounded-[16px] border border-[var(--border-default)] bg-[var(--bg-canvas)] p-1.5 sm:w-auto">
                  <a
                    href={`mailto:${SITE_LINKS.email}`}
                    className="inline-flex min-w-0 items-center gap-2 rounded-[12px] px-3 py-2 text-[13.5px] font-medium text-[var(--ink-primary)] transition-colors hover:bg-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-blue-ink)]" />
                    <span className="truncate">{SITE_LINKS.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy email address"
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-[12px] px-3 py-2 text-[12.5px] font-medium transition-all active:scale-[0.97] ${
                      copied
                        ? "bg-[var(--accent-blue-ink)] text-white"
                        : "bg-[var(--ink-primary)] text-white hover:bg-[var(--accent-blue-ink)]"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <span className="sr-only" role="status" aria-live="polite">
                  {copied ? "Email copied to clipboard." : ""}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Quiet Human Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-4 text-[13px] text-[var(--ink-muted)] sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <span className="font-medium text-[var(--ink-primary)]">Hitesh Ahuja</span>
            <span className="text-[var(--ink-subtle)]">·</span>
            <MumbaiClock compact />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCommandPalette}
              className="hidden items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-white px-2.5 py-1 font-mono text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)] sm:inline-flex"
            >
              <Command className="h-3 w-3" />K
            </button>
            <a
              href="#"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-white px-3 py-1 text-[12px] font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)]"
            >
              Top
              <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
