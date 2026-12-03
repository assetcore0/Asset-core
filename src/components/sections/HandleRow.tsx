import type { Icon } from "@phosphor-icons/react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export type Handle = { title: string; body: string; icon: Icon };

/** Four columns separated by vertical hairlines. No cards. */
export function HandleRow({
  title,
  body,
  items,
}: {
  title: string;
  body?: string;
  items: Handle[];
}) {
  return (
    <Section tone="tint">
      <SectionHeading title={title} body={body} />
      <ul className="mt-12 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title: t, body: b, icon: IconCmp }, i) => (
          <li key={t} className="sm:border-l sm:border-ink/15 sm:px-7 sm:first:border-l-0 sm:first:pl-0 lg:first:pl-0">
            <Reveal delay={i * 0.07}>
              <IconCmp size={36} weight="duotone" aria-hidden className="text-brand-mid" />
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {t}
              </h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{b}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
