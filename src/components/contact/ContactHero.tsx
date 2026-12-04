import { Container } from "@/components/ui/Container";
import { StackedHeadline } from "@/components/ui/StackedHeadline/StackedHeadline";

const lines = [{ text: "Let’s talk" }, { text: "about your site.", accent: true }];

/** Short hero. The form right below is the point of the page. */
export function ContactHero() {
  return (
    <section className="on-deep relative overflow-hidden bg-brand-deep text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-32 size-120 rounded-full bg-brand/15 blur-3xl"
      />
      <Container className="relative py-14 md:py-20">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-brand to-transparent" />
          Contact
        </p>
        <StackedHeadline
          as="h1"
          lines={lines}
          className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        />
        <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-cream/80 md:text-lg">
          Tell us about your property and we will get back to you.
        </p>
      </Container>
    </section>
  );
}
