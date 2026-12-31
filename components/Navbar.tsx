"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_LINKS } from "@/lib/portfolioData";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";

export default function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Track scroll elevation and active homepage section
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname === "/projects/cineplex" || pathname === "/projects/cms") {
        setActiveId("freelance");
      } else if (pathname.startsWith("/projects/")) {
        setActiveId("projects");
      } else {
        setActiveId("");
      }
      return;
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const resetTop = () => {
      if (window.scrollY < 180) setActiveId("");
    };
    window.addEventListener("scroll", resetTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", resetTop);
    };
  }, [pathname]);

  // Close mobile menu on Escape or route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-[1160px] items-center justify-center">
        {/* Desktop Floating Pill */}
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto hidden items-center gap-1.5 rounded-full px-2 py-1.5 transition-all duration-300 md:flex ${
            scrolled
              ? "glass-nav shadow-[0_14px_38px_-10px_rgba(17,21,34,0.16)]"
              : "glass-nav"
          }`}
        >
          {/* Brand Pill */}
          <Link
            href="/"
            aria-label="Hitesh Ahuja — Home"
            className="group mr-1 flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-[var(--bg-subtle)]/80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-ink)] text-[11px] font-bold tracking-tight text-white transition-transform duration-300 group-hover:scale-105">
              HA
            </span>
            <span className="hidden text-[13px] font-semibold tracking-[-0.015em] text-[var(--ink-primary)] lg:inline">
              Hitesh
            </span>
          </Link>

          {/* Nav Links with Sliding Active Pill */}
          <div className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive
                      ? "text-[var(--ink-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-ice)]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Resume Pill Action */}
          <a
            href={SITE_LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-ink)] px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] text-white transition-all duration-200 hover:bg-[var(--accent-blue-ink)] hover:shadow-[var(--shadow-pill-blue)] active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
        </nav>

        {/* Mobile Floating Pill */}
        <div className="pointer-events-auto flex w-full items-center justify-between rounded-full px-2.5 py-2 glass-nav md:hidden">
          <Link
            href="/"
            aria-label="Hitesh Ahuja — Home"
            className="flex items-center gap-2.5 rounded-full py-0.5 pl-0.5 pr-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-ink)] text-[11px] font-bold tracking-tight text-white">
              HA
            </span>
            <span className="text-[14px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
              Hitesh Ahuja
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <a
              href={SITE_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--surface-ink)] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[var(--accent-blue-ink)]"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/85 text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-ice-soft)]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Floating Glass Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="pointer-events-auto fixed inset-0 -z-10 bg-[#111522]/20 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              id="mobile-nav-sheet"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
              className="pointer-events-auto mx-auto mt-2.5 max-w-[560px] rounded-[28px] p-3 glass-panel md:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between rounded-[18px] px-4 text-[15px] font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--accent-ice)]/80 text-[var(--ink-primary)]"
                          : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]/70"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[var(--accent-blue-ink)]" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3">
                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[16px] border border-[var(--border-subtle)] bg-white/90 text-[13px] font-medium text-[var(--ink-primary)]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>
                <a
                  href={SITE_LINKS.gitlab}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[16px] border border-[var(--border-subtle)] bg-white/90 text-[13px] font-medium text-[var(--ink-primary)]"
                >
                  GitLab
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
