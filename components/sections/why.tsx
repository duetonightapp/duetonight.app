import { Check, X } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Logo } from "@/components/logo";

const rows = [
  {
    aspect: "Finding an assignment",
    whatsapp: "Scroll through 400 messages hoping someone mentioned it",
    duetonight: "Every assignment listed with its due date, always current",
  },
  {
    aspect: "Deadline reminders",
    whatsapp: "Someone panics in the chat at 11:40 PM — maybe",
    duetonight: "Automatic nudges days before, the night before, and final call",
  },
  {
    aspect: "Files & rubrics",
    whatsapp: "Buried between memes; re-uploaded five times, all expired",
    duetonight: "Attached to the assignment itself, one tap away",
  },
  {
    aspect: "Announcements",
    whatsapp: "Pinned message from March nobody has seen since",
    duetonight: "Pinned notices that stay visible until they expire",
  },
  {
    aspect: "New classmates joining",
    whatsapp: "\"Can someone forward everything from this semester?\"",
    duetonight: "Join the room, see the full history instantly",
  },
  {
    aspect: "Exam schedule changes",
    whatsapp: "Three contradictory screenshots of the same notice",
    duetonight: "One source of truth, updated in real time for everyone",
  },
];

export function WhyDueTonight() {
  return (
    <section id="why" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
            Why DueTonight
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Your class group chat was never built for this.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Group chats are great for memes. They&apos;re a terrible place to
            keep track of your grade.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <div className="overflow-hidden rounded-3xl border border-border">
            {/* Header */}
            <div className="grid grid-cols-[1fr_1.2fr_1.2fr] bg-surface-2 text-sm sm:grid-cols-[0.8fr_1.2fr_1.2fr]">
              <div className="p-4 sm:p-5" />
              <div className="flex items-center gap-2 border-l border-border p-4 font-semibold text-muted sm:p-5">
                <X className="size-4 shrink-0" aria-hidden="true" />
                <span>The class group chat</span>
              </div>
              <div className="flex items-center gap-2 border-l border-accent-solid/30 bg-accent-solid/[0.06] p-4 font-semibold sm:p-5">
                <Logo className="size-5 shrink-0" />
                <span>DueTonight</span>
              </div>
            </div>
            {/* Rows */}
            {rows.map(({ aspect, whatsapp, duetonight }) => (
              <div
                key={aspect}
                className="grid grid-cols-[1fr_1.2fr_1.2fr] border-t border-border bg-surface text-[13px] leading-relaxed sm:grid-cols-[0.8fr_1.2fr_1.2fr] sm:text-sm"
              >
                <div className="p-4 font-medium sm:p-5">{aspect}</div>
                <div className="flex items-start gap-2 border-l border-border p-4 text-muted sm:p-5">
                  <X
                    className="mt-0.5 size-3.5 shrink-0 text-muted/60"
                    aria-hidden="true"
                  />
                  {whatsapp}
                </div>
                <div className="flex items-start gap-2 border-l border-accent-solid/30 bg-accent-solid/[0.06] p-4 sm:p-5">
                  <Check
                    className="mt-0.5 size-3.5 shrink-0 text-mint"
                    aria-hidden="true"
                  />
                  {duetonight}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
