import { Quote } from "lucide-react";
import { Reveal, StaggerChild, StaggerGroup } from "@/components/motion";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "I used to find out about assignments from someone's story at midnight. Now my whole section runs on our DueTonight room.",
    name: "Maya R.",
    detail: "Sophomore · Mechanical Engineering",
    initials: "MR",
  },
  {
    quote:
      "As class rep I stopped answering 'when is it due?' forty times a week. I post it once and everyone gets reminded automatically.",
    name: "Daniel K.",
    detail: "Class Representative · Computer Science",
    initials: "DK",
  },
  {
    quote:
      "The night-before reminder has genuinely saved my grade twice this semester. Twice.",
    name: "Priya S.",
    detail: "Junior · Biology",
    initials: "PS",
  },
  {
    quote:
      "We moved our whole cohort off the group chat in a week. Files stopped disappearing. That alone was worth it.",
    name: "Tomás A.",
    detail: "Senior · Economics",
    initials: "TA",
  },
  {
    quote:
      "It's the only productivity web app I've kept past week two. It doesn't ask me to build a system — it just shows me what's due tonight.",
    name: "Aisha B.",
    detail: "Freshman · Psychology",
    initials: "AB",
  },
  {
    quote:
      "Our professor started posting the slides straight into the room. Even she got tired of the chat.",
    name: "Leo M.",
    detail: "Sophomore · History",
    initials: "LM",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="lamp-glow absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Students sleep better with DueTonight.
          </h2>
        </Reveal>

        <StaggerGroup className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {testimonials.map(({ quote, name, detail, initials }, i) => (
            <StaggerChild
              key={name}
              className={cn(
                "break-inside-avoid rounded-3xl border border-border bg-surface p-6",
                i === 1 && "border-accent-solid/30"
              )}
            >
              <Quote className="size-5 text-accent-solid/50" aria-hidden="true" />
              <blockquote className="mt-4 text-[15px] leading-relaxed">
                {quote}
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent-solid/12 font-display text-xs font-bold text-accent">
                  {initials}
                </span>
                <div>
                  <p className="text-sm font-semibold">{name}</p>
                  <p className="text-xs text-muted">{detail}</p>
                </div>
              </figcaption>
            </StaggerChild>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
