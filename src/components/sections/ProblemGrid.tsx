import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export type Problem = { title: string; body: string };

/** Numbered three-column list separated by hairlines. No cards. */
export function ProblemGrid({
  title,
  body,
  items,
}: {
  title: string;
  body?: string;
  items: Problem[];
}) {
  return (
    <Section>
      <SectionHeading title={title} body={body} />
      <ol className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={(i % 3) * 0.06} className="border-t border-ink/15 py-7">
              <span className="font-display text-sm font-semibold text-brand-mid">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[38ch] leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
