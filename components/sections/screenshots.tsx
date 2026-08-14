"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion";
import { PhoneFrame } from "@/components/phone-frame";
import {
  ScreenCalendar,
  ScreenDashboard,
  ScreenRoom,
} from "@/components/screens";

const ease = [0.22, 1, 0.36, 1] as const;

const screens = [
  {
    label: "Tonight view",
    caption: "What's due, sorted by urgency",
    Screen: ScreenDashboard,
  },
  {
    label: "Classroom rooms",
    caption: "One room per class, everything inside",
    Screen: ScreenRoom,
  },
  {
    label: "Deadline calendar",
    caption: "The whole month at a glance",
    Screen: ScreenCalendar,
  },
];

export function Screenshots() {
  const reduce = useReducedMotion();
  return (
    <section id="screens" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Screenshots
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Designed for the 11 PM study session.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Dark by default, quiet by design — an interface that respects tired
            eyes and short attention.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-end lg:gap-6">
          {screens.map(({ label, caption, Screen }, i) => (
            <motion.figure
              key={label}
              initial={reduce ? false : { opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease }}
              className={i === 1 ? "lg:-mb-6 lg:scale-105" : ""}
            >
              <PhoneFrame className="w-[270px]">
                <Screen />
              </PhoneFrame>
              <figcaption className="mt-5 text-center">
                <p className="font-display text-sm font-semibold">{label}</p>
                <p className="mt-0.5 text-xs text-muted">{caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
