"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { SITE_LINKS } from "@/lib/portfolioData";
import { EASE_SMOOTH } from "@/components/ui/MotionPrimitives";
import MumbaiClock from "@/components/ui/MumbaiClock";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-30 pb-18 sm:pt-40 sm:pb-24">
      {/* Signature Visual Element: One calm, slowly drifting blue-lavender-indigo orb */}
      <div
        aria-hidden="true"
        className="hero-orb-motion pointer-events-none absolute -top-24 -right-24 h-[380px] w-[380px] rounded-full blur-3xl sm:-top-20 sm:right-[-6%] sm:h-[520px] sm:w-[520px]"
        style={{ background: "var(--gradient-orb)" }}
      />

      <div className="relative mx-auto max-w-[960px] px-5 sm:px-8">
        {/* Quiet Personal Meta Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
          className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[var(--ink-muted)]"
        >
          <MumbaiClock />
          <span className="hidden text-[var(--ink-subtle)] sm:inline">·</span>
          <span className="text-[13px] text-[var(--ink-secondary)]">
            {SITE_LINKS.role} at {SITE_LINKS.company}
          </span>
        </motion.div>

        {/* Expressive Personal Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_SMOOTH }}
          className="mt-7 max-w-[780px] text-[clamp(2.35rem,5.6vw,4.15rem)] font-semibold leading-[1.07] tracking-[-0.04em] text-[var(--ink-primary)]"
        >
          Hey, I&apos;m Hitesh.
          <br />I build things <span className="gradient-text">for the web.</span>
        </motion.h1>

        {/* Natural Supporting Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: EASE_SMOOTH }}
          className="mt-6 max-w-[600px] text-[16.5px] leading-[1.72] text-[var(--ink-secondary)] sm:text-[18px]"
        >
          I&apos;m a software engineer who enjoys turning ideas into useful digital products — from
          frontend experiences to backend systems and AI-powered applications.
        </motion.p>

        {/* Clean, Restrained Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.2, ease: EASE_SMOOTH }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a
            href="#projects"
            className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-2.5 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-blue-ink)] active:scale-[0.98]"
          >
            Selected work
            <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-default)] bg-white px-5 py-2.5 text-[14px] font-medium text-[var(--ink-primary)] shadow-[var(--shadow-xs)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-accent)] active:scale-[0.98]"
          >
            Contact
          </a>

          <a
            href={SITE_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[46px] items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
          </a>
        </motion.div>

        {/* Quiet External Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[var(--ink-muted)]"
        >
          <a
            href={SITE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
          </a>
          <a
            href={SITE_LINKS.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 transition-colors hover:text-[var(--ink-primary)]"
          >
            GitLab
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-subtle)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-blue-ink)]" />
          </a>
          <span className="hidden text-[var(--ink-subtle)] sm:inline">·</span>
          <span className="hidden font-mono text-[11.5px] text-[var(--ink-subtle)] sm:inline">
            Press ⌘K to jump anywhere
          </span>
        </motion.div>
      </div>
    </section>
  );
}
