import { Section } from "@/components/ui/Section";
import { DayTimeline } from "./DayTimeline";

export function Day() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
            A day with Asset Core
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
            Managing today. Building better communities.
          </h2>
          <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-ink-soft md:text-lg">
            From the first inspection to the last report, we stay on top of every detail so your
            committee can focus on what matters most.
          </p>
        </div>
        <DayTimeline />
      </div>
    </Section>
  );
}
