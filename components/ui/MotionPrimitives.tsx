"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 360,
  damping: 30,
  mass: 0.8,
};

export function Reveal({
  children,
  delay = 0,
  y = 18,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const finalLabel = `${value.toFixed(decimals)}${suffix}`;
  const [display, setDisplay] = useState(value.toFixed(decimals));

  useEffect(() => {
    if (prefersReduced || !inView) return;

    const controls = animate(0, value, {
      duration: 1.05,
      ease: EASE_EDITORIAL,
      onUpdate(latest) {
        setDisplay(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [inView, value, decimals, prefersReduced]);

  return (
    <span ref={ref} aria-label={finalLabel} className="tabular-nums">
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  dark = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.11em] ${
          dark
            ? "border border-white/12 bg-white/8 text-[#DCE8FF]"
            : "border border-[var(--border-subtle)] bg-white/85 text-[var(--accent-blue-ink)] shadow-[var(--shadow-xs)]"
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            dark ? "bg-[var(--accent-lavender)]" : "bg-[var(--accent-blue)]"
          }`}
        />
        {eyebrow}
      </div>

      <h2
        className={`mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.035em] ${
          dark ? "text-[#F5F4F8]" : "text-[var(--ink-primary)]"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span
            className={
              dark
                ? "bg-gradient-to-r from-[#DCE8FF] via-[#B8A5FF] to-[#FF9B89] bg-clip-text text-transparent"
                : "text-[var(--accent-blue-ink)]"
            }
          >
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-[15px] leading-[1.7] sm:text-[16px] ${
            dark ? "text-[var(--ink-on-dark-muted)]" : "text-[var(--ink-muted)]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
