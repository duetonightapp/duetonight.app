import { cn } from "@/lib/utils";

/** Crescent-moon check — moon for the late night, tick for the done list. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("size-8", className)}
    >
      <rect width="32" height="32" rx="9" className="fill-accent-solid" />
      <path
        d="M22.5 18.5A8 8 0 0 1 12.4 8.6a8 8 0 1 0 10.1 9.9Z"
        className="fill-accent-fg"
      />
      <path
        d="M17 13.5l2.2 2.2 4.3-4.4"
        stroke="var(--accent-fg)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
