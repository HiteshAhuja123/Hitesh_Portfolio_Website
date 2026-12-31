import type { ProjectArtworkId } from "@/lib/portfolioData";

/**
 * Quiet, editorial abstract thumbnails for enterprise projects without public
 * screenshots. Uses the portfolio's restrained porcelain + blue-lavender-indigo
 * language without inventing confidential UI or fake client screens.
 */
export function ProjectArtwork({
  variant,
  compact = false,
}: {
  variant: ProjectArtworkId;
  compact?: boolean;
}) {
  const sizeClass = compact ? "h-28 w-44 rounded-[14px]" : "aspect-[16/10] w-full rounded-[16px]";

  if (variant === "chatbot") {
    return (
      <div
        aria-hidden="true"
        className={`relative ${sizeClass} overflow-hidden border border-[var(--border-hairline)] bg-gradient-to-br from-[#EDF1FF] via-[#F4F1FF] to-[#FAF9FD]`}
      >
        <div className="pointer-events-none absolute -top-10 -right-8 h-40 w-40 rounded-full bg-[#5B6EFF]/22 blur-2xl transition-transform duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -bottom-10 left-4 h-36 w-36 rounded-full bg-[#A794FF]/28 blur-2xl" />

        {/* Clean minimal dialogue rhythm */}
        <div className="relative flex h-full flex-col justify-center gap-2.5 p-5 sm:p-6">
          <div className="ml-auto h-7 w-[54%] rounded-full bg-[#141724] opacity-90 shadow-xs transition-transform duration-500 group-hover:-translate-y-0.5" />
          <div className="w-[74%] rounded-[14px] border border-white/90 bg-white/85 p-3 shadow-xs backdrop-blur-sm transition-transform duration-500 group-hover:translate-x-0.5">
            <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-[#5B6EFF] to-[#A794FF]" />
            <div className="mt-2 h-2 w-[52%] rounded-full bg-[#141724]/12" />
          </div>
          {!compact && (
            <div className="flex items-center gap-1.5 pt-1">
              <span className="h-1.5 w-8 rounded-full bg-[#5B6EFF]/75" />
              <span className="h-1.5 w-5 rounded-full bg-[#A794FF]/60" />
              <span className="h-1.5 w-5 rounded-full bg-[#141724]/10" />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (variant === "opd") {
    return (
      <div
        aria-hidden="true"
        className={`relative ${sizeClass} overflow-hidden border border-[var(--border-hairline)] bg-gradient-to-br from-[#F3F0FF] via-[#F7F6FC] to-[#EAF0FF]`}
      >
        <div className="pointer-events-none absolute -top-10 left-8 h-36 w-36 rounded-full bg-[#A794FF]/30 blur-2xl transition-transform duration-500 group-hover:scale-110" />
        <div className="pointer-events-none absolute -right-8 -bottom-10 h-36 w-36 rounded-full bg-[#5B6EFF]/20 blur-2xl" />

        {/* Serene multi-vertical layered tiles */}
        <div className="relative grid h-full grid-cols-3 gap-2.5 p-5 sm:p-6">
          <div className="col-span-2 flex flex-col justify-between rounded-[14px] border border-white/90 bg-white/85 p-3.5 shadow-xs backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-0.5">
            <div className="h-2 w-12 rounded-full bg-gradient-to-r from-[#5B6EFF] to-[#A794FF]" />
            <div className="space-y-1.5">
              <div className="h-2 w-[72%] rounded-full bg-[#141724]/14" />
              <div className="h-2 w-[48%] rounded-full bg-[#141724]/10" />
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="flex-1 rounded-[14px] bg-gradient-to-br from-[#5B6EFF]/18 to-[#A794FF]/28 transition-transform duration-500 group-hover:translate-y-0.5" />
            <div className="flex-1 rounded-[14px] border border-white/85 bg-white/75" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "campaign") {
    return (
      <div
        aria-hidden="true"
        className={`relative ${sizeClass} overflow-hidden border border-[var(--border-hairline)] bg-gradient-to-br from-[#E7EEFF] via-[#F2F4FF] to-[#F7F6FA]`}
      >
        <div className="pointer-events-none absolute right-2 bottom-0 h-28 w-28 rounded-full bg-[#5B6EFF]/25 blur-2xl" />

        <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
          {/* Minimal 6-step bar */}
          <div className="grid grid-cols-6 gap-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full ${
                  i < 4 ? "bg-[#5B6EFF]" : "bg-[#141724]/10"
                }`}
              />
            ))}
          </div>

          <div className="rounded-[12px] border border-white/90 bg-white/85 p-3 shadow-xs">
            <div className="h-2 w-1/2 rounded-full bg-[#141724]/70" />
            <div className="mt-2 h-2 w-3/4 rounded-full bg-[#5B6EFF]/25" />
          </div>
        </div>
      </div>
    );
  }

  // variant === "home"
  return (
    <div
      aria-hidden="true"
      className={`relative ${sizeClass} overflow-hidden border border-[var(--border-hairline)] bg-gradient-to-br from-[#F0ECFF] via-[#F7F6FA] to-[#E9EFFF]`}
    >
      <div className="pointer-events-none absolute top-0 right-2 h-28 w-28 rounded-full bg-[#A794FF]/30 blur-2xl" />

      <div className="relative flex h-full flex-col justify-center gap-2 p-4 sm:p-5">
        {[true, true, false].map((on, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-[10px] border border-white/90 bg-white/85 px-3 py-2"
          >
            <span className="h-1.5 w-16 rounded-full bg-[#141724]/20" />
            <span
              className={`flex h-3.5 w-6 items-center rounded-full p-0.5 ${
                on ? "justify-end bg-[#5B6EFF]" : "justify-start bg-[#141724]/14"
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-white" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
