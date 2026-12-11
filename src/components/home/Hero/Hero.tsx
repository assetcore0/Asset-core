import Image from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/site";
import { HeroMock } from "./HeroMock";

export function Hero() {
  return (
    <section className="on-deep relative overflow-hidden bg-brand-deep text-cream">
      <Container className="grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            {site.city} &middot; Integrated facility management
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl">
            Effortless management. Better community living.
          </h1>
          <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-cream/80 md:text-lg">
            One accountable team for housing societies, developers and
            commercial properties across Pune.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={site.ctaHref} size="lg" arrow>
              {site.ctaLabel}
            </Button>
            <Button href="/services" size="lg" variant="outline-light">
              Explore services
            </Button>
          </div>
        </div>

        {/* Photo with the dashboard card laid over it. On small screens the card sits below the photo. */}
        <div className="relative lg:pb-16">
          <div
            aria-hidden
            className="absolute -right-6 -top-6 size-40 rounded-full bg-brand md:size-56"
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:ml-auto lg:w-[88%]">
            <Image
              src="/images/hero-society.jpg"
              alt="Residential towers managed by Asset Core"
              fill
              fetchPriority="high"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative -mt-12 ml-4 sm:ml-8 lg:absolute lg:-bottom-2 lg:left-0 lg:mt-0 lg:ml-0">
            <HeroMock />
          </div>
        </div>
      </Container>
    </section>
  );
}
