"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion";

const faqs = [
  {
    q: "Is DueTonight free?",
    a: "Yes — every current feature is completely free for students. If we ever add premium features, the core experience of tracking assignments and getting reminders will stay free.",
  },
  {
    q: "How do I join my class's room?",
    a: "Someone in your class — usually a class rep — creates the room and shares a join code. Enter the code in the web app and you instantly see every assignment, notice, and file for that course.",
  },
  {
    q: "Who can post assignments in a room?",
    a: "Room admins (typically class reps or whoever created the room) post assignments and announcements. Any member can share study resources, and admins can promote other members to help manage the room.",
  },
  {
    q: "Do my professors need to use it?",
    a: "No. DueTonight is built student-first — it works perfectly when just your classmates use it. That said, plenty of professors and TAs join rooms to post materials directly once they see how organized things get.",
  },
  {
    q: "What platforms does it run on?",
    a: "DueTonight is a web app hosted at https://my.duetonight.app, accessible on any modern web browser across desktop, tablet, and mobile devices.",
  },
  {
    q: "How are reminders scheduled?",
    a: "Each assignment triggers a sequence: a heads-up a few days out, a reminder the evening before, and a final alert before the deadline. You can tune or mute each stage per class.",
  },
  {
    q: "What happens to my data if I delete my account?",
    a: "Account deletion removes your personal data from our systems as described in our Privacy Policy. Files you shared to a room can be removed before you go, or transferred to a room admin.",
  },
  {
    q: "When are the AI features coming?",
    a: "AI-generated study plans and note summaries are in private beta now. Open the web app at my.duetonight.app to get early access when they roll out.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Questions, answered.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion.Root
            type="single"
            collapsible
            className="mt-12 divide-y divide-border rounded-3xl border border-border bg-surface"
          >
            {faqs.map(({ q, a }) => (
              <Accordion.Item key={q} value={q}>
                <Accordion.Header>
                  <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-medium transition-colors duration-200 hover:text-accent">
                    {q}
                    <ChevronDown
                      className="size-4 shrink-0 text-muted transition-transform duration-300 group-data-[state=open]:rotate-180"
                      aria-hidden="true"
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[accordion-up_0.25s_ease-out] data-[state=open]:animate-[accordion-down_0.25s_ease-out]">
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                    {a}
                  </p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}
