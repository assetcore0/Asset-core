import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProblemsSwitch } from "./ProblemsSwitch";

export function Problems() {
  return (
    <Section>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        The reality on the ground
      </p>
      <SectionHeading
        title="Property management should not be a second job."
        body="Six common problems, and how we handle each one."
      />
      <ProblemsSwitch />
    </Section>
  );
}
