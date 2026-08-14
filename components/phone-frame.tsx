import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Pure-CSS phone frame. Pass any screen as children — screens live in
 * components/screens.tsx so mockups need no image assets.
 */
export function PhoneFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19] w-[280px] shrink-0 rounded-[2.6rem] bg-surface p-2 device-ring",
        className
      )}
    >
      {/* Dynamic island */}
      <div className="absolute top-4 left-1/2 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
      <div className="h-full w-full overflow-hidden rounded-[2rem] border border-border bg-background">
        {children}
      </div>
    </div>
  );
}
