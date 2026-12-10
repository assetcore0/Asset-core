import Image from "@/components/ui/Image";
import { ArrowRight, Check } from "@phosphor-icons/react/ssr";
import type { Audience } from "@/data/audience";

export const doorLinkClass =
  "group relative isolate block overflow-hidden rounded-3xl bg-brand-deep focus-visible:outline-brand";

/** The inside of one door card. No hooks, so the plain and the animated card share it. */
export function DoorCardContent({ audience }: { audience: Audience }) {
  return (
    <>
      <Image
        src={audience.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover transition duration-700 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/55 to-brand-deep/10"
      />
      <div className="relative flex min-h-[26rem] flex-col justify-end p-6 text-cream md:min-h-[30rem] md:p-8">
        <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
          {audience.label}
        </h2>
        <p className="mt-3 max-w-[40ch] leading-relaxed text-cream/85">{audience.body}</p>
        <ul className="mt-5 space-y-2 text-sm text-cream/90">
          {audience.points.slice(0, 3).map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <Check size={16} weight="bold" aria-hidden className="mt-0.5 shrink-0 text-brand" />
              {point}
            </li>
          ))}
        </ul>
        <span className="mt-7 inline-flex items-center gap-3 font-semibold">
          {audience.cta}
          <span className="grid size-10 place-items-center rounded-full bg-brand text-ink transition duration-300 group-hover:translate-x-1">
            <ArrowRight size={18} weight="bold" aria-hidden />
          </span>
        </span>
      </div>
    </>
  );
}
