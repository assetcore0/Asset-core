import Image from "@/components/ui/Image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { developerPillars } from "@/data/developers";

/** Photo on the left with a badge, four assurances on the right. */
export function Pillars() {
  return (
    <Section tone="tint">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[5/6]">
            <Image
              src="/images/possession.jpg"
              alt="Buyers reviewing a possession checklist"
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="absolute -bottom-5 left-5 rounded-full bg-brand-deep px-6 py-3 font-display text-lg font-semibold text-cream shadow-xl md:left-8">
            One day to hand over, <span className="text-brand">done right.</span>
          </p>
        </div>

        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
            Excellence happens on the ground
          </p>
          <SectionHeading
            title="Built ready. Handed over right."
            body="Every system, space and service prepared so your project is operational from day one."
          />
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {developerPillars.map(({ title, body, icon: IconCmp }) => (
              <li key={title} className="border-t border-ink/15 pt-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-deep text-brand">
                  <IconCmp size={26} weight="duotone" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
