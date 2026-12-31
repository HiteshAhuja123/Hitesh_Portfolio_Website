"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { SITE_LINKS } from "@/lib/portfolioData";
import { Reveal } from "@/components/ui/MotionPrimitives";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard environments
      const input = document.createElement("input");
      input.value = SITE_LINKS.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <Reveal>
          <div className="ink-mesh relative overflow-hidden rounded-[36px] px-6 py-14 text-center text-white shadow-[var(--shadow-panel)] sm:rounded-[44px] sm:px-12 sm:py-20">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.08] px-4 py-1.5 text-[12px] font-medium text-[#DCE8FF] backdrop-blur-md">
              <span className="coral-pulse h-2 w-2 rounded-full bg-[#FF9B89]" />
              Open to opportunities
            </div>

            {/* Headline */}
            <h2 className="mx-auto mt-6 max-w-2xl text-[clamp(2.1rem,5.4vw,3.8rem)] font-bold leading-[1.06] tracking-[-0.04em] text-white">
              Let&apos;s build something{" "}
              <span className="bg-gradient-to-r from-[#DCE8FF] via-[#B8A5FF] to-[#FF9B89] bg-clip-text text-transparent">
                great.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-[1.72] text-[#B4BCD4] sm:text-[17px]">
              Open to full-time opportunities, freelance projects and interesting engineering
              challenges.
            </p>

            {/* Interactive Email Copy + Mailto Bar */}
            <div className="mt-9 flex justify-center">
              <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-[26px] border border-white/14 bg-white/[0.07] p-2 backdrop-blur-xl sm:rounded-full">
                <a
                  href={`mailto:${SITE_LINKS.email}`}
                  className="inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/[0.08] sm:text-[15px]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#DCE8FF]" />
                  <span className="break-all">{SITE_LINKS.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 active:scale-[0.97] ${
                    copied
                      ? "bg-[#7185FF] text-white shadow-[var(--shadow-pill-blue)]"
                      : "bg-white text-[#111522] hover:bg-[#DCE8FF]"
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
                      Copy email
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            {/* Action Pills Row */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={`mailto:${SITE_LINKS.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#7185FF] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[var(--shadow-pill-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#8697FF]"
              >
                <Mail className="h-4 w-4" />
                Send an email
              </a>

              <a
                href={SITE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.06] px-5 py-2.5 text-[13.5px] font-medium text-[#F5F4F8] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.12]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 text-[#DCE8FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={SITE_LINKS.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.06] px-5 py-2.5 text-[13.5px] font-medium text-[#F5F4F8] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.12]"
              >
                GitLab
                <ArrowUpRight className="h-4 w-4 text-[#B8A5FF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={SITE_LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#B8A5FF]/35 bg-[#B8A5FF]/15 px-5 py-2.5 text-[13.5px] font-semibold text-[#E5DCFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B8A5FF]/25"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>
        </Reveal>

        {/* Minimal Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-4 px-2 py-4 text-[13px] text-[var(--ink-muted)] sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-ink)] text-[10px] font-bold text-white">
              HA
            </span>
            <span className="font-medium text-[var(--ink-primary)]">Hitesh Ahuja</span>
            <span className="text-[var(--ink-subtle)]">·</span>
            <span>2026</span>
          </div>

          <div className="flex items-center gap-4">
            <span>{SITE_LINKS.location}</span>
            <a
              href="#"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[var(--ink-primary)] shadow-[var(--shadow-xs)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-blue)]/35 hover:text-[var(--accent-blue-ink)]"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
