import Image from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StackedHeadline } from "@/components/ui/StackedHeadline/StackedHeadline";
import { site } from "@/data/site";

const lines = [
  { text: "Management that gives" },
  { text: "your committee" },
  { text: "its time back.", accent: true },
];

const promises = [
  "Dedicated property manager",
  "One-stop solution",
  "Bye-law consultancy",
];

/** The only centred hero on the site. A night photo sits behind, drifting slowly on desktop only. */
export function SocietiesHero() {
  return (
    <section className="on-deep relative isolate overflow-hidden bg-brand-deep text-cream">
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-society.jpg"
          alt=""
          fill
          fetchPriority="high"
          sizes="100vw"
          className="object-cover lg:animate-about-zoom"
        />
        <div className="absolute inset-0 bg-brand-deep/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-deep" />
      </div>

      <Container className="py-20 text-center md:py-28 lg:py-32">
        <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-cream/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand">
          <span aria-hidden className="size-1.5 rounded-full bg-brand" />
          For housing societies
        </p>
        <StackedHeadline
          as="h1"
          lines={lines}
          className="mx-auto mt-7 max-w-5xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        />
        <p className="mx-auto mt-7 max-w-[56ch] text-base leading-relaxed text-cream/80 md:text-lg">
          A dedicated property manager for facilities, vendors and
          administration, so your society runs smoothly every day.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href={site.ctaHref} size="lg" arrow>
            {site.ctaLabel}
          </Button>
          <Button href="#a-day" size="lg" variant="outline-light">
            See a typical day
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-cream/15 pt-7 text-sm text-cream/75">
          {promises.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              {p}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
