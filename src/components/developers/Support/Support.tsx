import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { developerSupport } from "@/data/developers";
import { site } from "@/data/site";

/**
 * On hover-capable screens from 1024px the description slides up when you hover a card.
 * On touch screens, even wide ones, it is always shown, so nothing is hidden behind a hover.
 */
const hideUntilHover =
  "[@media(hover:hover)_and_(min-width:1024px)]:translate-y-3 [@media(hover:hover)_and_(min-width:1024px)]:opacity-0 [@media(hover:hover)_and_(min-width:1024px)]:group-hover:translate-y-0 [@media(hover:hover)_and_(min-width:1024px)]:group-hover:opacity-100";

export function Support() {
  return (
    <Section tone="deep">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
        Our support for developers
      </p>
      <SectionHeading title="We get your building ready." onDeep />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {developerSupport.map(({ title, body, icon: IconCmp }) => (
          <li
            key={title}
            className="group relative flex min-h-[17rem] flex-col justify-between overflow-hidden rounded-3xl border border-cream/15 bg-cream/[0.05] p-7 transition duration-300 hover:border-brand/50 hover:bg-cream/[0.09] md:p-8"
          >
            <IconCmp
              size={44}
              weight="duotone"
              aria-hidden
              className="text-brand transition duration-300 group-hover:scale-110"
            />
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
              <p
                className={`mt-3 leading-relaxed text-cream/75 transition duration-300 ${hideUntilHover}`}
              >
                {body}
              </p>
            </div>
          </li>
        ))}

        {/* Sixth tile: the way in. */}
        <li>
          <a
            href={site.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full min-h-[17rem] flex-col justify-between rounded-3xl bg-brand p-7 text-ink transition duration-300 hover:bg-brand-hover md:p-8"
          >
            <span className="grid size-11 place-items-center rounded-full bg-brand-deep text-cream transition duration-300 group-hover:rotate-45">
              <ArrowUpRight size={22} weight="bold" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-2xl font-semibold tracking-tight">
                Talk about your project
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </span>
              <span className="mt-2 block leading-relaxed text-ink/80">
                Tell us the timeline and we will plan the readiness.
              </span>
            </span>
          </a>
        </li>
      </ul>
    </Section>
  );
}
