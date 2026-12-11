import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SegmentsSwitch } from "./SegmentsSwitch";

export function Segments() {
  return (
    <Section>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        Who we serve
      </p>
      <SectionHeading
        title="Every property deserves professional management."
        body="From housing societies to hospitals, one accountable team keeps daily operations on track."
      />
      <SegmentsSwitch />
    </Section>
  );
}
