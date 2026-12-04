import { Sparkle } from "@phosphor-icons/react/ssr";
import { segments } from "@/data/segments";

/** One half of the loop. It is rendered twice so there is no gap when it wraps. */
function Half({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {/* The list is repeated so one half is wider than any screen. */}
      {[...segments, ...segments].map((seg, i) => (
        <li key={`${seg.title}-${i}`} className="flex items-center">
          <span className="px-6 font-display text-lg font-semibold uppercase tracking-[0.18em] text-ink md:px-10 md:text-2xl">
            {seg.title}
          </span>
          <Sparkle size={20} weight="fill" aria-hidden className="shrink-0 text-brand-deep" />
        </li>
      ))}
    </ul>
  );
}

/** Green band with the five kinds of property we manage. Pure CSS, runs on every screen. */
export function Ticker() {
  return (
    <div className="overflow-hidden bg-brand py-4 md:py-5" role="presentation">
      <div className="flex w-max animate-cta-marquee motion-reduce:animate-none">
        <Half />
        <Half hidden />
      </div>
    </div>
  );
}
