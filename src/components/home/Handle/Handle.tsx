import type { CSSProperties } from "react";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { handleItems } from "@/data/home";

/**
 * Left: heading that stays in view. Right: four cards that pile up as you scroll.
 * The pile-up is plain CSS (position: sticky) and only switches on from 1024px.
 * On phones and tablets the cards are an ordinary stacked list.
 */
export function Handle() {
  return (
    <Section tone="tint">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
            What we handle
          </p>
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
            Everything your property needs, handled.
          </h2>
          <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-ink-soft md:text-lg">
            Four areas of daily operations, run by one accountable team. End to end, nothing left
            unmanaged.
          </p>
          <div className="mt-8">
            <Button href="/services" variant="dark" arrow>
              See all services
            </Button>
          </div>
        </div>

        <ol className="space-y-5 lg:space-y-8">
          {handleItems.map(({ title, body, icon: IconCmp, points }, i) => (
            <li
              key={title}
              style={{ "--i": i } as CSSProperties}
              className="lg:sticky lg:top-[calc(7rem+var(--i)*1.25rem)]"
            >
              <article className="rounded-3xl border border-line bg-cream p-6 shadow-[0_-14px_30px_-20px_rgba(1,47,34,0.35)] md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-sm font-semibold tabular-nums tracking-[0.2em] text-brand-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <IconCmp size={40} weight="duotone" aria-hidden className="text-brand-text" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {title}
                </h3>
                <p className="mt-2 max-w-[48ch] leading-relaxed text-ink-soft">{body}</p>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 border-t border-line pt-6 sm:grid-cols-2">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-snug">
                      <CheckCircle
                        size={18}
                        weight="fill"
                        aria-hidden
                        className="mt-px shrink-0 text-brand-text"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
