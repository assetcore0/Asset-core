import { Sparkle } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui/Container";
import { CtaAction } from "@/components/cta/CtaAction";
import { site } from "@/data/site";

const marqueeText = "Let’s talk about your site";

/** One half of the marquee. It is rendered twice so the loop has no gap. */
function MarqueeHalf({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex items-center">
          <span className="px-6 font-display text-5xl font-semibold text-transparent [-webkit-text-stroke:1px_rgb(247_241_237/0.3)] md:px-10 md:text-7xl">
            {marqueeText}
          </span>
          <Sparkle size={32} weight="fill" className="shrink-0 text-brand" />
        </div>
      ))}
    </div>
  );
}

/** Closing call to action. Uses the single site-wide contact label. */
export function CtaBanner({
  title = "Let us run the day to day.",
  body = "Tell us about your property and we will propose a management plan that fits.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <div className="on-deep relative overflow-hidden rounded-3xl bg-brand-deep text-cream">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand/25 blur-3xl"
          />

          <div className="relative px-6 pt-14 md:px-14 md:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
              Ready when you are
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-6xl">
              {title}
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-cream/80 md:text-lg">
              {body}
            </p>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <CtaAction />
              <p className="text-sm text-cream/60">
                {site.city} &middot; Residential &middot; Commercial &middot; Corporate
              </p>
            </div>
          </div>

          <div className="relative mt-14 overflow-hidden border-t border-cream/15 py-5 md:mt-20">
            <div className="flex w-max animate-cta-marquee motion-reduce:animate-none">
              <MarqueeHalf />
              <MarqueeHalf hidden />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
