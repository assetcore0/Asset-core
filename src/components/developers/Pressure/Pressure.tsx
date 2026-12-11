import { Section } from "@/components/ui/Section";
import { developerProblems } from "@/data/developers";

/** Left: the statement stays in view. Right: four pressure points; a green bar fills across the top on hover. */
export function Pressure() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
            The reality on the ground
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
            Possession day is fixed. Operational readiness is not.
          </h2>
        </div>

        <ol className="grid gap-5 sm:grid-cols-2">
          {developerProblems.map((p, i) => (
            <li
              key={p.title}
              className="group relative overflow-hidden rounded-3xl border border-ink/10 bg-cream-deep/60 p-7 md:p-8"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span className="font-display text-sm font-semibold tabular-nums tracking-[0.2em] text-brand-text">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                {p.title}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
