import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export type Step = { title: string; body: string };

/** Four-step process, horizontal on desktop with a connecting line. */
export function ProcessSteps({
  id,
  title,
  body,
  steps,
}: {
  id?: string;
  title: string;
  body?: string;
  steps: Step[];
}) {
  return (
    <Section id={id}>
      <SectionHeading title={title} body={body} />
      <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        <div
          aria-hidden
          className="absolute left-0 right-0 top-5 hidden h-px bg-ink/20 md:block"
        />
        {steps.map((step, i) => (
          <li key={step.title} className="relative">
            <Reveal delay={i * 0.08}>
              <span className="relative grid size-10 place-items-center rounded-full bg-brand font-display text-base font-semibold text-ink">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 max-w-[30ch] leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
