import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StackedHeadline } from "@/components/ui/StackedHeadline/StackedHeadline";
import { site } from "@/data/site";
import { ReadinessCard } from "./ReadinessCard";

const lines = [
  { text: "Your building," },
  { text: "operationally ready" },
  { text: "before residents arrive.", accent: true },
];

export function DevelopersHero() {
  return (
    <section className="on-deep relative overflow-hidden bg-brand-deep text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-24 size-160 rounded-full bg-brand/10 blur-3xl"
      />
      <Container className="relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            <span aria-hidden className="h-px w-8 bg-gradient-to-r from-brand to-transparent" />
            For developers
          </p>
          <StackedHeadline
            as="h1"
            lines={lines}
            className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          />
          <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-cream/80 md:text-lg">
            Pre-possession maintenance, a dedicated manager and a clean handover to the society.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={site.ctaHref} size="lg" arrow>
              {site.ctaLabel}
            </Button>
            <Button href="#approach" size="lg" variant="outline-light">
              See our approach
            </Button>
          </div>
        </div>

        <div className="lg:justify-self-end">
          <ReadinessCard />
        </div>
      </Container>
    </section>
  );
}
