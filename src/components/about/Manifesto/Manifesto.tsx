import { Section } from "@/components/ui/Section";
import { StackedHeadline } from "@/components/ui/StackedHeadline/StackedHeadline";
import { ManifestoBackdrop } from "./ManifestoBackdrop";

const lines = [
  { text: "One team." },
  { text: "One standard." },
  { text: "One successful handover.", accent: true },
];

/** Closing statement, taken from the developers deck. */
export function Manifesto() {
  return (
    <Section tone="deep" className="relative isolate overflow-hidden py-24 text-center md:py-36">
      <ManifestoBackdrop />
      <p className="mb-8 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
        Our standard
      </p>
      <StackedHeadline
        lines={lines}
        className="mx-auto max-w-5xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
      />
      <p className="mx-auto mt-8 max-w-[44ch] text-base leading-relaxed text-cream/80 md:text-lg">
        Every successful handover begins with disciplined execution. Excellence happens on the
        ground.
      </p>
    </Section>
  );
}
