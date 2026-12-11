import { Section } from "@/components/ui/Section";
import { MissionText } from "./MissionText";

export function Mission() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
        <div>
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
            Our mission
          </p>
          <MissionText />
        </div>
        <div className="space-y-5 border-l-2 border-brand pl-6 md:pl-8">
          <p className="leading-relaxed text-ink">
            Professional support for housing societies that want structured operations,
            transparent management and a better resident experience.
          </p>
          <p className="leading-relaxed text-ink-soft">
            For developers, we get the building operationally ready before the first resident
            arrives.
          </p>
        </div>
      </div>
    </Section>
  );
}
