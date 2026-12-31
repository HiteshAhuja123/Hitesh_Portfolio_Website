"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cloud,
  Code2,
  Database,
  Monitor,
  Radio,
  Server,
  Sparkles,
} from "lucide-react";
import { SKILL_GROUPS, type AccentTone, type SkillGroup } from "@/lib/portfolioData";
import { Reveal, SectionHeader, SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";

const TONE_MAP: Record<
  AccentTone,
  { iconBg: string; iconText: string; chipHover: string; dot: string }
> = {
  blue: {
    iconBg: "bg-[#EEF4FF]",
    iconText: "text-[#495EEB]",
    chipHover: "hover:border-[#7185FF]/45 hover:bg-[#EEF4FF] hover:text-[#374BD4]",
    dot: "bg-[#7185FF]",
  },
  lavender: {
    iconBg: "bg-[#F2EEFF]",
    iconText: "text-[#6852D6]",
    chipHover: "hover:border-[#B8A5FF]/60 hover:bg-[#F2EEFF] hover:text-[#6852D6]",
    dot: "bg-[#B8A5FF]",
  },
  coral: {
    iconBg: "bg-[#FFF0ED]",
    iconText: "text-[#C64D39]",
    chipHover: "hover:border-[#FF9B89]/60 hover:bg-[#FFF0ED] hover:text-[#C64D39]",
    dot: "bg-[#FF9B89]",
  },
  ice: {
    iconBg: "bg-[#DCE8FF]/80",
    iconText: "text-[#374BD4]",
    chipHover: "hover:border-[#7185FF]/45 hover:bg-[#DCE8FF]/60 hover:text-[#374BD4]",
    dot: "bg-[#7185FF]",
  },
};

function SkillCategoryIcon({ icon }: { icon: SkillGroup["icon"] }) {
  switch (icon) {
    case "monitor":
      return <Monitor className="h-[18px] w-[18px]" />;
    case "code":
      return <Code2 className="h-[18px] w-[18px]" />;
    case "server":
      return <Server className="h-[18px] w-[18px]" />;
    case "sparkles":
      return <Sparkles className="h-[18px] w-[18px]" />;
    case "cloud":
      return <Cloud className="h-[18px] w-[18px]" />;
    case "database":
      return <Database className="h-[18px] w-[18px]" />;
    case "radio":
      return <Radio className="h-[18px] w-[18px]" />;
  }
}

export default function Skills() {
  const [selected, setSelected] = useState<string>("all");

  const visibleGroups =
    selected === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selected);

  return (
    <section id="skills" className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
        <div className="rounded-[34px] border border-white/80 bg-[#ECEAF4]/75 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] sm:rounded-[42px] sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeader
                eyebrow="Tech Stack"
                title="Tools & ecosystem"
                subtitle="Technologies I build with across interfaces, backend APIs, AI workflows, cloud infrastructure and production analytics."
              />
            </Reveal>

            {/* Filterable iOS Pill Strip */}
            <Reveal delay={0.08} className="w-full lg:w-auto">
              <div
                role="tablist"
                aria-label="Filter technology domains"
                className="flex flex-wrap gap-1.5 rounded-[22px] border border-[var(--border-subtle)] bg-white/85 p-1.5 shadow-[var(--shadow-xs)] backdrop-blur-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selected === "all"}
                  onClick={() => setSelected("all")}
                  className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    selected === "all"
                      ? "text-white"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {selected === "all" && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-[var(--surface-ink)]"
                    />
                  )}
                  <span className="relative z-10">All</span>
                </button>

                {SKILL_GROUPS.map((group) => {
                  const isActive = selected === group.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelected(group.id)}
                      className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skills-filter-pill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-[var(--surface-ink)]"
                        />
                      )}
                      <span className="relative z-10">{group.label}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Interactive Bento Grid */}
          <div
            className={`mt-8 grid gap-4 ${
              selected === "all"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {visibleGroups.map((group, index) => {
              const tone = TONE_MAP[group.tone];
              const spanClass =
                selected === "all" && (group.id === "frontend" || group.id === "realtime")
                  ? "lg:col-span-2"
                  : "";

              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: selected === "all" ? index * 0.04 : 0 }}
                  className={`card-elevated rounded-[26px] p-6 ${spanClass}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${tone.iconBg} ${tone.iconText}`}
                      >
                        <SkillCategoryIcon icon={group.icon} />
                      </div>
                      <div>
                        <h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                          {group.label}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] text-[var(--ink-muted)]">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-muted)]">
                      {group.skills.length}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-2 rounded-[13px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[13px] font-medium text-[var(--ink-secondary)] transition-all duration-200 hover:-translate-y-0.5 ${tone.chipHover}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
