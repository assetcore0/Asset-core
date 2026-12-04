import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StackedHeadline } from "@/components/ui/StackedHeadline/StackedHeadline";
import { site } from "@/data/site";
import { HeroBackdrop } from "./HeroBackdrop";

const lines = [
  { text: "One team." },
  { text: "Full accountability." },
  { text: "Zero gaps.", accent: true },
];

export function AboutHero() {
  return (
    <section className="on-deep relative isolate overflow-hidden bg-brand-deep text-cream">
      <HeroBackdrop />
      <Container className="flex min-h-[78svh] flex-col justify-center py-24 md:py-32 lg:min-h-[86svh]">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-brand to-transparent" />
          About {site.name}
        </p>
        <StackedHeadline
          as="h1"
          lines={lines}
          className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl"
        />
        <p className="mt-8 max-w-[52ch] text-base leading-relaxed text-cream/80 md:text-lg">
          {site.name} is a {site.city}-based property management company for housing societies,
          developers and commercial properties.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button href={site.ctaHref} size="lg" arrow>
            {site.ctaLabel}
          </Button>
          <Button href="/services" size="lg" variant="outline-light">
            Our services
          </Button>
        </div>
      </Container>
    </section>
  );
}
