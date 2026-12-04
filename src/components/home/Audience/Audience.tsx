import { Section } from "@/components/ui/Section";
import { AudienceTabs } from "./AudienceTabs";

export function Audience() {
  return (
    <Section tone="deep">
      <div className="text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          How can we help you?
        </p>
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
          Two kinds of properties. One accountable team.
        </h2>
      </div>
      <AudienceTabs />
    </Section>
  );
}
