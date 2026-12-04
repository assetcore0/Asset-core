import { Container } from "@/components/ui/Container";
import { DayCards, DayHeading } from "./DayCards";

/** Phones and tablets: heading, then a swipeable row of cards that snap into place. Native scrolling, no JS. */
export function DayCarouselStatic() {
  return (
    <section id="a-day" className="on-deep bg-brand-deep py-16 text-cream md:py-24">
      <Container>
        <DayHeading />
      </Container>
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 [scrollbar-width:none] md:scroll-pl-8 md:px-8 [&::-webkit-scrollbar]:hidden">
        <DayCards />
      </ul>
      <p aria-hidden className="mt-4 px-5 text-xs uppercase tracking-[0.2em] text-cream/50 md:px-8">
        Swipe to see the day
      </p>
    </section>
  );
}
