import {
  Bell,
  FolderOpen,
  LayoutDashboard,
  ListChecks,
  Megaphone,
  Paperclip,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Reveal, StaggerChild, StaggerGroup } from "@/components/motion";
import { cn } from "@/lib/utils";

const features = [
  {
    Icon: ListChecks,
    title: "Assignment tracking",
    body: "Every task from every class in one running list, sorted by what's due next — so the panic-scroll through group chats ends tonight.",
    span: "lg:col-span-2",
  },
  {
    Icon: Bell,
    title: "Smart deadline reminders",
    body: "Nudges tuned to how students actually work: a heads-up days out, a push the night before, and a final call before 11:59.",
  },
  {
    Icon: Users,
    title: "Classroom rooms",
    body: "One room per class. Join with a code and everything for that course lives in one place.",
  },
  {
    Icon: Paperclip,
    title: "Assignment attachments",
    body: "Rubrics, prompts, and datasets attached right where the deadline is — no inbox archaeology.",
  },
  {
    Icon: Megaphone,
    title: "Announcements",
    body: "Class-wide notices that stay pinned instead of drowning in 400 unread messages.",
  },
  {
    Icon: FolderOpen,
    title: "Shared resources",
    body: "Notes, past papers, and study guides pooled by the whole room. One person uploads, everyone passes.",
  },
  {
    Icon: Zap,
    title: "Real-time updates",
    body: "Deadline extended? New file posted? The room updates for everyone, instantly.",
  },
  {
    Icon: LayoutDashboard,
    title: "Beautiful dashboard",
    body: "A calm, dark-first home screen that shows tonight's work first and hides everything that can wait.",
  },
  {
    Icon: Sparkles,
    title: "AI features",
    body: "Study plans built from your actual deadlines, summaries of shared notes, and smarter reminders.",
    soon: true,
    span: "lg:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Features
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Everything your class needs, nothing it doesn&apos;t.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            DueTonight replaces the chaos of group chats, screenshots, and
            memory with a single organized home for every course.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, title, body, soon, span }) => (
            <StaggerChild
              key={title}
              className={cn(
                "group relative rounded-3xl border border-border bg-surface p-6 transition-all duration-300 hover:border-accent-solid/35 hover:shadow-[0_16px_48px_-16px_var(--glow)]",
                span
              )}
            >
              <div className="flex size-11 items-center justify-center rounded-2xl bg-accent-solid/12 transition-transform duration-300 group-hover:scale-110">
                <Icon className="size-5 text-accent" />
              </div>
              <h3 className="mt-5 flex items-center gap-2 font-display text-lg font-semibold">
                {title}
                {soon && (
                  <span className="rounded-full bg-accent-solid/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-accent uppercase">
                    Coming soon
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </StaggerChild>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
