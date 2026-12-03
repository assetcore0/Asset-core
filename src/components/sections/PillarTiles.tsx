import type { Icon } from "@phosphor-icons/react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export type Pillar = { title: string; body: string; icon: Icon };

const surfaces = [
  "bg-brand text-ink",
  "bg-cream-deep text-ink",
  "on-deep bg-brand-deep text-cream",
  "bg-brand-tint text-ink",
];

/** Four tiles, each on a different surface from the one palette. */
export function PillarTiles({
  title,
  body,
  items,
}: {
  title: string;
  body?: string;
  items: Pillar[];
}) {
  return (
    <Section>
      <SectionHeading title={title} body={body} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title: t, body: b, icon: IconCmp }, i) => (
          <li key={t}>
            <Reveal delay={i * 0.07} className="h-full">
              <article
                className={cn(
                  "flex h-full min-h-60 flex-col justify-between rounded-3xl p-6 md:p-7",
                  surfaces[i % surfaces.length],
                )}
              >
                <IconCmp size={36} weight="duotone" aria-hidden />
                <div className="mt-10">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {t}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-80">{b}</p>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
