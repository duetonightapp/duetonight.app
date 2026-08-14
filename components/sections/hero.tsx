"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/countdown";
import { PhoneFrame } from "@/components/phone-frame";
import { ScreenDashboard } from "@/components/screens";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Amber pool of lamplight behind the content */}
      <div className="lamp-glow absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <motion.p
            {...fade(0)}
            className="inline-flex items-center rounded-full glass px-4 py-1.5 font-mono text-xs text-muted"
          >
            <Countdown />
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 font-display text-[2.75rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl"
          >
            Never miss another{" "}
            <span className="relative inline-block text-accent">
              assignment
              <svg
                viewBox="0 0 200 9"
                aria-hidden="true"
                className="absolute -bottom-1 left-0 w-full text-accent-solid/50"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 7c40-5 120-5 196-2"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
          >
            DueTonight keeps your entire classroom organized by bringing
            assignments, deadlines, notices, and study resources together in
            one place.
          </motion.p>

          <motion.div
            {...fade(0.3)}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button asChild size="lg">
              <Link href={site.appUrl}>
                Open web app
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href={site.appUrl}>
                <Sparkles className="size-4 text-accent" />
                Join the beta
              </Link>
            </Button>
          </motion.div>

          <motion.p {...fade(0.4)} className="mt-6 text-xs text-muted">
            Free for students · Web App · No credit card
          </motion.p>
        </div>

        {/* Phone mockup with slight float */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.25, ease }}
          className="flex justify-center"
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <PhoneFrame className="w-[290px] sm:w-[310px]">
              <ScreenDashboard />
            </PhoneFrame>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
