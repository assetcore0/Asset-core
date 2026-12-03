import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { segments } from "@/data/segments";

/** Compact "who we serve" strip that scrolls sideways on small screens. */
export function ServedPills() {
  return (
    <Section tone="tint">
      <SectionHeading title="Who we serve." />
      <ul className="-mx-5 mt-10 flex snap-x gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {segments.map((s) => (
          <li
            key={s.title}
            className="shrink-0 snap-start rounded-full bg-cream px-6 py-3.5 text-base font-semibold"
          >
            {s.title}
          </li>
        ))}
      </ul>
    </Section>
  );
}
