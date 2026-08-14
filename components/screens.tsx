import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  FlaskConical,
  Home,
  Megaphone,
  Paperclip,
  Pin,
  Sigma,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ---------- shared bits ---------- */

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-muted">
      <span>11:47 PM</span>
      <span className="tracking-widest">●●●</span>
    </div>
  );
}

function TabBar({ active }: { active: "home" | "rooms" | "calendar" }) {
  const tabs = [
    { id: "home", Icon: Home, label: "Tonight" },
    { id: "rooms", Icon: Users, label: "Rooms" },
    { id: "calendar", Icon: Calendar, label: "Calendar" },
    { id: "alerts", Icon: Bell, label: "Alerts" },
  ] as const;
  return (
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-around border-t border-border bg-surface/90 px-2 py-2.5 backdrop-blur">
      {tabs.map(({ id, Icon, label }) => (
        <div
          key={id}
          className={cn(
            "flex flex-col items-center gap-0.5 text-[8px] font-medium",
            id === active ? "text-accent" : "text-muted"
          )}
        >
          <Icon className="size-4" />
          {label}
        </div>
      ))}
    </div>
  );
}

function DueChip({
  label,
  urgent,
}: {
  label: string;
  urgent?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-semibold",
        urgent
          ? "bg-accent-solid/15 text-accent"
          : "bg-surface-2 text-muted"
      )}
    >
      {urgent && (
        <span className="size-1 rounded-full bg-accent-solid animate-soft-pulse" />
      )}
      {label}
    </span>
  );
}

/* ---------- Screen 1: Tonight dashboard ---------- */

export function ScreenDashboard() {
  return (
    <div className="relative flex h-full flex-col text-foreground">
      <StatusBar />
      <div className="flex-1 overflow-hidden px-4 pt-6">
        <p className="font-mono text-[9px] tracking-[0.2em] text-accent uppercase">
          Thu · Oct 24
        </p>
        <h3 className="mt-1 font-display text-lg font-bold leading-tight">
          Due tonight, Maya
        </h3>
        <p className="mt-0.5 text-[10px] text-muted">
          2 assignments · 1 quiz coming up
        </p>

        <div className="mt-4 space-y-2.5">
          <div className="rounded-2xl border border-accent-solid/30 bg-accent-solid/[0.07] p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-accent-solid/15">
                  <Sigma className="size-3.5 text-accent" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold leading-tight">
                    Problem Set 6
                  </p>
                  <p className="text-[9px] text-muted">MATH 201 · Calculus II</p>
                </div>
              </div>
              <DueChip label="2h 13m" urgent />
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[8.5px] text-muted">
              <Paperclip className="size-3" />
              pset6.pdf · rubric attached
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-mint/10">
                  <FlaskConical className="size-3.5 text-mint" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold leading-tight">
                    Lab Report: Titration
                  </p>
                  <p className="text-[9px] text-muted">CHEM 110 · Section B</p>
                </div>
              </div>
              <DueChip label="11:59 PM" urgent />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-lg bg-surface-2">
                  <BookOpen className="size-3.5 text-muted" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold leading-tight">
                    Quiz 3 · Renaissance Art
                  </p>
                  <p className="text-[9px] text-muted">HIST 240</p>
                </div>
              </div>
              <DueChip label="Fri 9 AM" />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-3 opacity-70">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 text-mint" />
              <p className="text-[11px] font-medium text-muted line-through">
                Reading response · ENG 102
              </p>
            </div>
          </div>
        </div>
      </div>
      <TabBar active="home" />
    </div>
  );
}

/* ---------- Screen 2: Classroom room ---------- */

export function ScreenRoom() {
  return (
    <div className="relative flex h-full flex-col text-foreground">
      <StatusBar />
      <div className="flex-1 overflow-hidden px-4 pt-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-accent-solid/15 font-display text-xs font-bold text-accent">
            M2
          </span>
          <div>
            <h3 className="font-display text-sm font-bold leading-tight">
              MATH 201 · Calc II
            </h3>
            <p className="text-[9px] text-muted">
              42 students · Prof. Okafor
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-border bg-surface p-3">
          <div className="flex items-center gap-1.5 text-[9px] font-semibold text-accent">
            <Pin className="size-3" />
            PINNED
          </div>
          <p className="mt-1.5 text-[10.5px] leading-snug">
            Midterm moved to <b>Nov 4</b>. Chapters 5–8. Formula sheet allowed
            — one page, handwritten.
          </p>
        </div>

        <div className="mt-3 space-y-2.5">
          <div className="rounded-2xl border border-border bg-surface p-3">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-accent-solid/15">
                <FileText className="size-3.5 text-accent" />
              </span>
              <div className="flex-1">
                <p className="text-[11px] font-semibold leading-tight">
                  Problem Set 6 posted
                </p>
                <p className="text-[9px] text-muted">
                  Due Oct 24 · 11:59 PM
                </p>
              </div>
              <DueChip label="Due" urgent />
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-3">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-mint/10">
                <Paperclip className="size-3.5 text-mint" />
              </span>
              <div className="flex-1">
                <p className="text-[11px] font-semibold leading-tight">
                  lecture-12-notes.pdf
                </p>
                <p className="text-[9px] text-muted">
                  Shared by Priya · 34 downloads
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-3">
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-lg bg-surface-2">
                <Megaphone className="size-3.5 text-muted" />
              </span>
              <div className="flex-1">
                <p className="text-[11px] font-semibold leading-tight">
                  Office hours canceled Friday
                </p>
                <p className="text-[9px] text-muted">Prof. Okafor · 2h ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <TabBar active="rooms" />
    </div>
  );
}

/* ---------- Screen 3: Deadline calendar ---------- */

export function ScreenCalendar() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const dots: Record<number, "accent" | "mint"> = {
    3: "accent",
    9: "mint",
    10: "accent",
    16: "accent",
    22: "mint",
    23: "accent",
  };
  return (
    <div className="relative flex h-full flex-col text-foreground">
      <StatusBar />
      <div className="flex-1 overflow-hidden px-4 pt-6">
        <h3 className="font-display text-lg font-bold">October</h3>
        <p className="text-[10px] text-muted">6 deadlines this month</p>

        <div className="mt-3 grid grid-cols-7 gap-1 text-center">
          {days.map((d, i) => (
            <span
              key={`${d}${i}`}
              className="py-1 text-[8px] font-semibold text-muted"
            >
              {d}
            </span>
          ))}
          {Array.from({ length: 28 }, (_, i) => {
            const day = i + 1;
            const today = day === 24;
            return (
              <div
                key={day}
                className={cn(
                  "relative flex aspect-square items-center justify-center rounded-lg text-[9.5px]",
                  today
                    ? "bg-accent-solid font-bold text-accent-fg"
                    : "text-foreground/80"
                )}
              >
                {day}
                {dots[day] && !today && (
                  <span
                    className={cn(
                      "absolute bottom-0.5 size-1 rounded-full",
                      dots[day] === "accent" ? "bg-accent-solid" : "bg-mint"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
            <span className="size-1.5 rounded-full bg-accent-solid" />
            <p className="flex-1 text-[10px] font-medium">
              Problem Set 6 · MATH 201
            </p>
            <span className="font-mono text-[8.5px] text-muted">Oct 24</span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
            <span className="size-1.5 rounded-full bg-mint" />
            <p className="flex-1 text-[10px] font-medium">
              Essay draft · ENG 102
            </p>
            <span className="font-mono text-[8.5px] text-muted">Oct 27</span>
          </div>
        </div>
      </div>
      <TabBar active="calendar" />
    </div>
  );
}
