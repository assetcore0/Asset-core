import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export type DayStep = { title: string; body: string };

/** "A day with Asset Core": eight numbered tiles on a deep panel. */
export function DayGrid({
  id,
  title,
  body,
  steps,
}: {
  id?: string;
  title: string;
  body?: string;
  steps: DayStep[];
}) {
  return (
    <Section id={id} tone="deep">
      <SectionHeading title={title} body={body} onDeep />
      <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-cream/15 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-brand-deep">
            <Reveal delay={(i % 4) * 0.06} className="h-full p-6 md:p-7">
              <span className="font-display text-4xl font-semibold text-brand">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-lg font-semibold tracking-tight">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">{s.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
