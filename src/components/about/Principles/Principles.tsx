import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principles } from "@/data/about";

export function Principles() {
  return (
    <Section tone="tint">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        What you can expect
      </p>
      <SectionHeading title="How we work, every day." />
      <ol className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-3">
        {principles.map((p, i) => (
          <li key={p.title} className="border-t border-ink/15 py-7">
            <span className="font-display text-sm font-semibold tabular-nums tracking-[0.2em] text-brand-text">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-2 max-w-[38ch] leading-relaxed text-ink-soft">{p.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
