import type { Icon } from "@phosphor-icons/react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export type Feature = { title: string; body: string; icon: Icon };

/** Two-column icon cards on a green-tinted section. */
export function FeatureGrid({
  title,
  body,
  items,
}: {
  title: string;
  body?: string;
  items: Feature[];
}) {
  return (
    <Section tone="tint">
      <SectionHeading title={title} body={body} />
      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {items.map(({ title: t, body: b, icon: IconCmp }, i) => (
          <li key={t}>
            <Reveal
              delay={(i % 2) * 0.08}
              className="flex h-full gap-5 rounded-3xl bg-cream p-6 md:p-8"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-deep text-brand">
                <IconCmp size={26} aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {t}
                </h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{b}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
