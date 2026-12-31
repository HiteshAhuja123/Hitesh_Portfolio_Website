"use client";

import { useEffect, useState } from "react";

function formatMumbaiTime() {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export default function MumbaiClock({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    setTime(formatMumbaiTime());
    const id = window.setInterval(() => setTime(formatMumbaiTime()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  if (compact) {
    return (
      <span className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
        Mumbai, India{time ? ` · ${time} IST` : ""}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--ink-muted)] tabular-nums">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-[var(--accent-blue)]"
      />
      <span>Mumbai, India</span>
      {time && (
        <>
          <span className="text-[var(--ink-subtle)]">/</span>
          <span>{time} IST</span>
        </>
      )}
    </span>
  );
}
