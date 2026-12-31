"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 360,
  damping: 32,
  mass: 0.8,
};

export function Reveal({
  children,
  delay = 0,
  y = 14,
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
      transition={{ duration: 0.48, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        <h2 className="text-[clamp(1.5rem,2.8vw,2rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-[var(--ink-primary)]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 max-w-[560px] text-[15px] leading-[1.68] text-[var(--ink-muted)]">
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
