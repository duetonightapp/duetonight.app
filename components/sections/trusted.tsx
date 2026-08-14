import { Reveal } from "@/components/motion";

const courses = [
  "MATH 201 · Calculus II",
  "CHEM 110 · Gen Chemistry",
  "CS 161 · Data Structures",
  "ENG 102 · Composition",
  "BIO 220 · Genetics",
  "HIST 240 · Art History",
  "ECON 101 · Microeconomics",
  "PHYS 150 · Mechanics",
  "PSY 200 · Cognition",
  "STAT 210 · Probability",
];

export function Trusted() {
  return (
    <section aria-label="Built for college students" className="py-14">
      <Reveal>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-muted uppercase">
          Built for college students — in rooms like these
        </p>
      </Reveal>
      <div
        className="relative mt-8 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-3">
          {[...courses, ...courses].map((course, i) => (
            <span
              key={i}
              aria-hidden={i >= courses.length}
              className="rounded-full border border-border bg-surface px-5 py-2.5 font-mono text-xs whitespace-nowrap text-muted"
            >
              {course}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
