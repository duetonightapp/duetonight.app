import type { Metadata } from "next";
import {
  Compass,
  Eye,
  Heart,
  Mail,
  MapPin,
  MessagesSquare,
  Moon,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Reveal, StaggerChild, StaggerGroup } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why DueTonight exists: the story behind the student productivity web app that keeps college classrooms organized and deadlines met.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About DueTonight",
    description:
      "Why DueTonight exists: the story behind the student productivity web app that keeps college classrooms organized and deadlines met.",
    url: "/about",
  },
};

const values = [
  {
    Icon: Users,
    title: "Students first",
    body: "Every decision starts with the question: does this help a stressed student at 11 PM? If not, we don't ship it.",
  },
  {
    Icon: Moon,
    title: "Calm over noise",
    body: "Productivity tools shouldn't add anxiety. DueTonight surfaces only what matters tonight and quiets everything else.",
  },
  {
    Icon: ShieldCheck,
    title: "Privacy by default",
    body: "Your coursework is your business. We collect the minimum, sell nothing, and make deletion easy.",
  },
  {
    Icon: MessagesSquare,
    title: "Built with classrooms",
    body: "Features come from real rooms — class reps, group chats, and the chaos we've all lived through.",
  },
];

const roadmap = [
  {
    period: "Now",
    items: [
      "Classroom rooms with assignments, notices & attachments",
      "Smart deadline reminders on the web app",
      "Shared resource library per room",
    ],
  },
  {
    period: "Next",
    items: [
      "AI study plans generated from your real deadlines",
      "Note summaries for shared resources",
      "PWA & mobile offline support",
    ],
  },
  {
    period: "Later",
    items: [
      "Calendar sync (Google / Apple / Outlook)",
      "University LMS integrations",
      "Study group scheduling inside rooms",
    ],
  },
];

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About"
      title="Built by students who kept missing deadlines."
      lead="DueTonight started as a fix for our own group-chat chaos and grew into a mission: no student should ever lose a grade to a message they never saw."
    >
      <div className="space-y-16">
        {/* Mission */}
        <section>
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold">
            <Compass className="size-5 text-accent" />
            Our mission
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Give every college student a single, reliable place where their
            classes live — so keeping up isn&apos;t a memory game, and no
            assignment, project, submission, or exam slips through the cracks.
          </p>
        </section>

        {/* The problem */}
        <section>
          <h2 className="font-display text-2xl font-semibold">
            The problem students face
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
            <p>
              Coursework today is scattered across group chats, email threads,
              LMS portals, screenshots, and word of mouth. The assignment brief
              is in one place, the deadline change is in another, and the
              rubric is a photo someone took of a whiteboard.
            </p>
            <p>
              The cost isn&apos;t just stress — it&apos;s real grades. Every
              semester, students lose marks not because they couldn&apos;t do
              the work, but because they didn&apos;t know it existed, or found
              out at 11:40 PM.
            </p>
          </div>
        </section>

        {/* Why it was created / founder story */}
        <section>
          <h2 className="font-display text-2xl font-semibold">
            Why DueTonight was created
          </h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
            <p>
              DueTonight was born the night our founder missed a project
              submission that had been announced only once — in a group chat
              with 380 unread messages. The grade was gone, but the idea
              stuck: what if the classroom itself was organized, instead of
              every student trying to organize it alone?
            </p>
            <p className="rounded-2xl border border-border bg-surface p-5 italic">
              &ldquo;Every productivity app asked me to build a system. I
              didn&apos;t need a system — I needed to know what was due
              tonight.&rdquo;
              <span className="mt-2 block font-mono text-xs not-italic text-accent">
                — Founder, DueTonight
              </span>
            </p>
          </div>
        </section>

        {/* Vision */}
        <section>
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold">
            <Eye className="size-5 text-accent" />
            Our vision
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            A world where every classroom — from a 10-person seminar to a
            500-person lecture — runs on a shared, living source of truth, and
            where &ldquo;I didn&apos;t know it was due&rdquo; is a sentence no
            student ever has to say again.
          </p>
        </section>

        {/* Values */}
        <section>
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold">
            <Heart className="size-5 text-accent" />
            Core values
          </h2>
          <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-2">
            {values.map(({ Icon, title, body }) => (
              <StaggerChild
                key={title}
                className="rounded-3xl border border-border bg-surface p-6"
              >
                <Icon className="size-5 text-accent" />
                <h3 className="mt-3 font-display text-base font-semibold">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {body}
                </p>
              </StaggerChild>
            ))}
          </StaggerGroup>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="scroll-mt-24">
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold">
            <MapPin className="size-5 text-accent" />
            Future roadmap
          </h2>
          <div className="mt-6 space-y-4">
            {roadmap.map(({ period, items }) => (
              <Reveal key={period}>
                <div className="rounded-3xl border border-border bg-surface p-6">
                  <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                    {period}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-solid"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24">
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-semibold">
            <Mail className="size-5 text-accent" />
            Contact
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            We read everything — feature ideas, bug reports, and stories about
            deadlines rescued at the last minute.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${site.emails.support}`}
              className="rounded-2xl border border-border bg-surface px-5 py-4 transition-colors hover:border-accent-solid/40"
            >
              <p className="text-xs text-muted">Support</p>
              <p className="mt-0.5 text-sm font-medium">
                {site.emails.support}
              </p>
            </a>
            <a
              href={`mailto:${site.emails.hello}`}
              className="rounded-2xl border border-border bg-surface px-5 py-4 transition-colors hover:border-accent-solid/40"
            >
              <p className="text-xs text-muted">Everything else</p>
              <p className="mt-0.5 text-sm font-medium">{site.emails.hello}</p>
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
