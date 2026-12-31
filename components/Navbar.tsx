"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_LINKS } from "@/lib/portfolioData";
import { EASE_SMOOTH, SPRING_GENTLE } from "@/components/ui/MotionPrimitives";
import { openCommandPalette } from "@/components/ui/CommandPalette";
import MumbaiClock from "@/components/ui/MumbaiClock";

export default function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/projects/")) {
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
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const resetOnTop = () => {
      if (window.scrollY < 160) setActiveId("");
    };
    window.addEventListener("scroll", resetOnTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", resetOnTop);
    };
  }, [pathname]);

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
      <div className="mx-auto max-w-[960px]">
        {/* Desktop Bar */}
        <nav
          aria-label="Primary navigation"
          className="nav-shell pointer-events-auto hidden items-center justify-between rounded-full px-3 py-2 md:flex"
        >
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-full px-2.5 py-1 text-[14px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-blue-ink)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ background: "var(--gradient-signature)" }}
            />
            <span>Hitesh Ahuja</span>
          </Link>

          <div className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? "text-[var(--ink-primary)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={SPRING_GENTLE}
                      className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-ice)]/80"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick command menu"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-white/80 px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--ink-primary)]"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <a
              href={SITE_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 rounded-full bg-[var(--ink-primary)] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[var(--accent-blue-ink)]"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </nav>

        {/* Mobile Bar */}
        <div className="nav-shell pointer-events-auto flex items-center justify-between rounded-full px-3 py-2 md:hidden">
          <Link
            href="/"
            className="flex items-center gap-2 pl-1 text-[14px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{ background: "var(--gradient-signature)" }}
            />
            <span>Hitesh Ahuja</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <a
              href={SITE_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1 rounded-full bg-[var(--ink-primary)] px-3.5 text-[12.5px] font-medium text-white"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-panel"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white text-[var(--ink-primary)]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMenuOpen(false)}
              className="pointer-events-auto fixed inset-0 -z-10 bg-[#141724]/18 backdrop-blur-[2px] md:hidden"
            />
            <motion.nav
              id="mobile-menu-panel"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              className="pointer-events-auto mx-auto mt-2.5 max-w-[960px] rounded-[22px] border border-[var(--border-default)] bg-white p-3 shadow-[var(--shadow-popover)] md:hidden"
            >
              <div className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between rounded-[14px] px-4 text-[15px] font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--bg-tint)] text-[var(--ink-primary)]"
                          : "text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)]" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-hairline)] px-2 pt-3">
                <MumbaiClock compact />
                <div className="flex items-center gap-3 text-[13px] font-medium text-[var(--ink-muted)]">
                  <a
                    href={SITE_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-[var(--ink-primary)]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={SITE_LINKS.gitlab}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-[var(--ink-primary)]"
                  >
                    GitLab
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
