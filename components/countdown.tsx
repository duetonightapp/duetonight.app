"use client";

import { useEffect, useState } from "react";

/**
 * Signature element: a live countdown to tonight's 11:59 PM — the hour every
 * student knows. Renders on the client only to avoid hydration mismatch.
 */
export function Countdown({ className }: { className?: string }) {
  const [left, setLeft] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const deadline = new Date(now);
      deadline.setHours(23, 59, 0, 0);
      if (deadline <= now) deadline.setDate(deadline.getDate() + 1);
      const ms = deadline.getTime() - now.getTime();
      const h = Math.floor(ms / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      const s = Math.floor((ms % 60_000) / 1000);
      setLeft(
        `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(
          s
        ).padStart(2, "0")}`
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      <span
        className="mr-2 inline-block size-1.5 rounded-full bg-accent-solid animate-soft-pulse"
        aria-hidden="true"
      />
      {left ? (
        <>
          <span className="tabular-nums">{left}</span> until 11:59&nbsp;PM
        </>
      ) : (
        <>counting down to 11:59&nbsp;PM</>
      )}
    </span>
  );
}
