import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { approach } from "@/data/about";

/** Four steps, each with a large faint number behind it. Plain CSS, same on every screen. */
export function Approach() {
  return (
    <Section tone="tint">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        Our approach
      </p>
      <SectionHeading title="A process built around your community." />
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {approach.map(({ title, body, icon: IconCmp }, i) => (
          <li
            key={title}
            className="group relative overflow-hidden rounded-3xl bg-cream p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(1,47,34,0.4)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-2 -top-4 font-display text-[7rem] font-semibold leading-none text-ink/[0.05] transition duration-500 group-hover:text-brand/25"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <IconCmp size={36} weight="duotone" aria-hidden className="relative text-brand-text" />
            <h3 className="relative mt-10 font-display text-2xl font-semibold tracking-tight">
              {title}
            </h3>
            <p className="relative mt-3 leading-relaxed text-ink-soft">{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
