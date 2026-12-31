import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-28"
    >
      <div
        aria-hidden="true"
        className="hero-orb-motion pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "var(--gradient-orb)" }}
      />

      <div className="relative mx-auto max-w-[520px] text-center">
        <span className="inline-flex rounded-full border border-[var(--border-hairline)] bg-white px-3 py-1 font-mono text-[12px] text-[var(--accent-blue-ink)] shadow-[var(--shadow-xs)]">
          404 · Not found
        </span>

        <h1 className="mt-5 text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--ink-primary)]">
          Looks like this page took a <span className="gradient-text">detour.</span>
        </h1>

        <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--ink-muted)]">
          Whatever you were looking for isn&apos;t at this route. You can head back home or explore
          selected work instead.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent-blue-ink)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back home
          </Link>

          <Link
            href="/#projects"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-default)] bg-white px-5 py-2.5 text-[14px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--border-accent)]"
          >
            Selected work
            <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
