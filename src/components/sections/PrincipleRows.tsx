import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export type Principle = { title: string; body: string };

/** Large rows, one principle each: title left, text right. */
export function PrincipleRows({
  title,
  items,
}: {
  title: string;
  items: Principle[];
}) {
  return (
    <Section>
      <SectionHeading title={title} />
      <ul className="mt-12">
        {items.map((p, i) => (
          <li key={p.title}>
            <Reveal className="grid gap-3 border-t border-ink/15 py-8 md:grid-cols-[1fr_1.2fr] md:gap-12 md:py-10">
              <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                <span className="mr-4 text-brand-mid">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p.title}
              </h3>
              <p className="max-w-[52ch] text-lg leading-relaxed text-ink-soft">
                {p.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
