import type { ReactNode } from "react";
import { Reveal } from "@/components/motion";

/** Shared shell for legal + long-form pages. */
export function PageShell({
  eyebrow,
  title,
  lead,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="lamp-glow absolute inset-x-0 top-0 h-[480px] -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            {title}
          </h1>
          {lead && (
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {lead}
            </p>
          )}
          {updated && (
            <p className="mt-4 font-mono text-xs text-muted">
              Last updated: {updated}
            </p>
          )}
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          {children}
        </Reveal>
      </div>
    </div>
  );
}

/** Numbered section for legal documents. */
export function LegalSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-border py-8 first:border-t-0 first:pt-0">
      <h2 className="flex items-baseline gap-3 font-display text-xl font-semibold">
        <span className="font-mono text-sm font-medium text-accent">
          {number}
        </span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted [&_b]:font-semibold [&_b]:text-foreground [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
