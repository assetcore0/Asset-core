import Image from "@/components/ui/Image";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { societySupport } from "@/data/societies";
import { cn } from "@/lib/cn";
import { SpotlightGrid } from "./SpotlightGrid";

/**
 * Grid placement for the six tiles, in the order of societySupport:
 * one-stop (wide), dedicated manager (big, with photo), admin, bye-law, vendors (wide), set-up (wide).
 */
const placement = [
  "lg:col-span-2",
  "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  "",
  "",
  "sm:col-span-2 lg:col-span-2",
  "sm:col-span-2 lg:col-span-2",
];
const BIG = 1;

const glow =
  "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgba(83,177,84,0.22),transparent_65%)]";

export function Support() {
  return (
    <Section tone="tint">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-text">
        How we support your society
      </p>
      <SectionHeading title="One partner for everything the committee carries." />

      <SpotlightGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(11rem,auto)]">
        {societySupport.map(({ title, body, icon: IconCmp }, i) => {
          const big = i === BIG;
          return (
            <li
              key={title}
              data-tile
              className={cn(
                "group relative isolate overflow-hidden rounded-3xl p-6 md:p-8",
                big ? "on-deep bg-brand-deep text-cream" : "bg-cream text-ink",
                placement[i],
              )}
            >
              {big && (
                <>
                  <Image
                    src="/images/property-manager.jpg"
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="-z-10 object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-deep via-brand-deep/70 to-brand-deep/30"
                  />
                </>
              )}
              <span aria-hidden className={glow} />
              <div
                className={cn(
                  "relative flex h-full flex-col",
                  big ? "min-h-[22rem] justify-end" : "justify-between gap-8",
                )}
              >
                <span
                  className={cn(
                    "grid size-12 place-items-center rounded-2xl",
                    big ? "bg-brand text-ink" : "bg-brand-tint text-brand-text",
                    !big && "transition duration-300 group-hover:bg-brand group-hover:text-ink",
                    big && "absolute left-0 top-0",
                  )}
                >
                  <IconCmp size={26} weight="duotone" aria-hidden />
                </span>
                <div>
                  <h3
                    className={cn(
                      "font-display font-semibold tracking-tight",
                      big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl",
                    )}
                  >
                    {title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 leading-relaxed",
                      big ? "max-w-[36ch] text-cream/85" : "text-ink-soft",
                    )}
                  >
                    {body}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </SpotlightGrid>
    </Section>
  );
}
