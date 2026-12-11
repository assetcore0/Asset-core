import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessStepper } from "./ProcessStepper";
import type { Step } from "./StepItems";

/** "Our approach": four numbered steps joined by a line. Shared by the society and developer pages. */
export function Process({
  title,
  body,
  steps,
}: {
  title: string;
  body?: string;
  steps: Step[];
}) {
  return (
    <Section tone="tint">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        Our approach
      </p>
      <SectionHeading title={title} body={body} />
      <div className="mt-14">
        <ProcessStepper steps={steps} />
      </div>
    </Section>
  );
}
