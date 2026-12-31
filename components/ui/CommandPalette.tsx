"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { NAV_ITEMS, PORTFOLIO_PROJECTS, SITE_LINKS } from "@/lib/portfolioData";

type CommandAction = {
  id: string;
  group: "Navigate" | "Projects" | "Connect" | "Easter Egg";
  label: string;
  hint?: string;
  run: () => void;
};

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent("open-command-palette"));
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showWhoami, setShowWhoami] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setShowWhoami(false);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const actions = useMemo<CommandAction[]>(() => {
    const navActions: CommandAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: "Navigate",
      label: item.label,
      hint: item.href,
      run: () => {
        setOpen(false);
        router.push(item.href);
      },
    }));

    const projectActions: CommandAction[] = PORTFOLIO_PROJECTS.map((project) => ({
      id: `proj-${project.slug}`,
      group: "Projects",
      label: project.title,
      hint: project.kind,
      run: () => {
        setOpen(false);
        router.push(project.href);
      },
    }));

    const connectActions: CommandAction[] = [
      {
        id: "copy-email",
        group: "Connect",
        label: copied ? "Email copied" : "Copy email address",
        hint: SITE_LINKS.email,
        run: () => {
          navigator.clipboard?.writeText(SITE_LINKS.email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "open-resume",
        group: "Connect",
        label: "Open resume PDF",
        hint: "PDF",
        run: () => {
          setOpen(false);
          window.open(SITE_LINKS.resume, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-linkedin",
        group: "Connect",
        label: "LinkedIn",
        hint: "External",
        run: () => {
          setOpen(false);
          window.open(SITE_LINKS.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-gitlab",
        group: "Connect",
        label: "GitLab",
        hint: "External",
        run: () => {
          setOpen(false);
          window.open(SITE_LINKS.gitlab, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "whoami",
        group: "Easter Egg",
        label: "Run whoami",
        hint: "terminal note",
        run: () => {
          setShowWhoami((prev) => !prev);
        },
      },
    ];

    return [...navActions, ...projectActions, ...connectActions];
  }, [router, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint?.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1)
      );
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command menu"
          className="fixed inset-0 z-[150] flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-[#141724]/25 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[520px] overflow-hidden rounded-[22px] border border-[var(--border-default)] bg-white shadow-[var(--shadow-popover)]"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a section, project, or try whoami..."
                className="w-full bg-transparent text-[14px] text-[var(--ink-primary)] placeholder:text-[var(--ink-subtle)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command menu"
                className="rounded-lg p-1 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Optional Developer Easter Egg Output */}
            <AnimatePresence>
              {showWhoami && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-b border-[var(--border-hairline)] bg-[#141724] px-4 py-3.5 font-mono text-[12px] leading-[1.7] text-[#E3EAFF]"
                >
                  <div className="text-[#A794FF]">$ whoami</div>
                  <div className="mt-1">hitesh — full-stack software engineer in mumbai.</div>
                  <div className="text-[#9CA5C4]">
                    building web products, studying how systems work, and sweating the details.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Results */}
            <div className="max-h-[320px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-3 py-8 text-center text-[13px] text-[var(--ink-muted)]">
                  Nothing matched &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={action.run}
                      className={`flex w-full items-center justify-between rounded-[12px] px-3 py-2.5 text-left text-[13.5px] transition-colors ${
                        active
                          ? "bg-[var(--bg-tint)] text-[var(--ink-primary)]"
                          : "text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {action.group === "Projects" && (
                          <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent-blue-ink)]" />
                        )}
                        {action.group === "Navigate" && (
                          <ArrowRight className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                        )}
                        {action.id === "copy-email" &&
                          (copied ? (
                            <Check className="h-3.5 w-3.5 text-[var(--accent-blue-ink)]" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                          ))}
                        {action.id === "open-resume" && (
                          <FileText className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                        )}
                        {(action.id === "open-linkedin" || action.id === "open-gitlab") && (
                          <Mail className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                        )}
                        {action.group === "Easter Egg" && (
                          <Terminal className="h-3.5 w-3.5 text-[var(--accent-lavender-ink)]" />
                        )}
                        <span className="font-medium">{action.label}</span>
                      </span>

                      {action.hint && (
                        <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                          {action.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hint */}
            <div className="flex items-center justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
