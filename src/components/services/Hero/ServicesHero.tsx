import { Container } from "@/components/ui/Container";
import { StackedHeadline } from "@/components/ui/StackedHeadline/StackedHeadline";
import { audiences } from "@/data/audience";
import { DoorCard } from "./DoorCard";

const lines = [{ text: "Services for societies" }, { text: "and developers.", accent: true }];

/** Short deep-green hero. The two cards under the heading are the real call to action. */
export function ServicesHero() {
  return (
    <section className="on-deep relative overflow-hidden bg-brand-deep text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-160 rounded-full bg-brand/10 blur-3xl"
      />
      <Container className="relative pb-14 pt-14 md:pb-20 md:pt-20">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-brand to-transparent" />
          Services
        </p>
        <StackedHeadline
          as="h1"
          lines={lines}
          className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        />
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-cream/80 md:text-lg">
          Two focused offerings, one standard: a dedicated property manager and full
          accountability. Choose the one that fits.
        </p>

        <ul className="mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {audiences.map((audience) => (
            <li key={audience.id}>
              <DoorCard audience={audience} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
