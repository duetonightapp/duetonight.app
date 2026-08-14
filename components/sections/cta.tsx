import Link from "next/link";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function CTA() {
  return (
    <section id="app" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-surface px-6 py-16 text-center sm:px-12 sm:py-24">
            <div className="lamp-glow absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
                It&apos;s not due yet
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
                Ready to stop missing deadlines?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Join your classroom in under a minute. Free for students on the
                web app.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={site.appUrl} aria-label="Open the DueTonight web app">
                    Open web app
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href={site.appUrl} aria-label="Try the DueTonight web app">
                    <Sparkles className="size-4 text-accent" />
                    Try web app
                  </Link>
                </Button>
              </div>
              <p className="mt-8 text-sm text-muted">
                Questions?{" "}
                <a
                  href={`mailto:${site.emails.support}`}
                  className="inline-flex items-center gap-1 font-medium text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  <Mail className="size-3.5" />
                  {site.emails.support}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
