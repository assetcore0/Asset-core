import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { site } from "@/data/site";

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
        <div className="on-deep relative overflow-hidden rounded-3xl bg-brand-deep px-6 py-14 text-cream md:px-14 md:py-20">
          <div
            aria-hidden
            className="absolute -bottom-24 -right-16 size-72 rounded-full bg-brand/90 md:size-96"
          />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-cream/80 md:text-lg">
              {body}
            </p>
            <div className="mt-8">
              <Button href={site.ctaHref} size="lg" arrow>
                {site.ctaLabel}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
