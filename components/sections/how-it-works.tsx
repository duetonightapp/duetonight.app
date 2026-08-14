import { KeyRound, Inbox, BellRing, PartyPopper } from "lucide-react";
import { Reveal, StaggerChild, StaggerGroup } from "@/components/motion";

const steps = [
  {
    Icon: KeyRound,
    time: "8:00 PM",
    title: "Join your classroom",
    body: "Grab the room code from a classmate or your class rep and you're in. Every course gets its own room.",
  },
  {
    Icon: Inbox,
    time: "8:01 PM",
    title: "Receive assignments",
    body: "New assignments, files, and notices land in the room the moment they're posted — with due dates attached.",
  },
  {
    Icon: BellRing,
    time: "9:30 PM",
    title: "Get reminders",
    body: "DueTonight nudges you before it matters: days ahead, the night before, and one last call.",
  },
  {
    Icon: PartyPopper,
    time: "11:41 PM",
    title: "Never miss deadlines",
    body: "Submitted with eighteen minutes to spare. Check it off, close the laptop, sleep well.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="lamp-glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            How it works
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            One evening with DueTonight.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Four steps between you and never losing track of a deadline again.
          </p>
        </Reveal>

        <StaggerGroup className="relative mt-16 grid gap-8 sm:gap-4 lg:grid-cols-4">
          {/* Connecting line on desktop */}
          <div
            className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block"
            aria-hidden="true"
          />
          {steps.map(({ Icon, time, title, body }) => (
            <StaggerChild key={title} className="relative text-center lg:px-3">
              <div className="relative z-10 mx-auto flex size-14 items-center justify-center rounded-2xl glass">
                <Icon className="size-6 text-accent" />
              </div>
              <p className="mt-4 font-mono text-[11px] font-semibold tracking-widest text-accent">
                {time}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-semibold">
                {title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted">
                {body}
              </p>
            </StaggerChild>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
