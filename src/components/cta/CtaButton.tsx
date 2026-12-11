import { ArrowRight } from "@phosphor-icons/react/ssr";
import { site } from "@/data/site";

/**
 * The closing "Book a consultation" button. It is built to look pressable:
 * a ring that keeps pulsing outward, a streak of light sweeping across, and an arrow that nudges forward.
 * Everything here is CSS, so phones get it too. No hooks, so the desktop magnet can wrap it.
 */
export function CtaButton() {
  return (
    <a
      href={site.ctaHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative isolate inline-flex w-full items-center justify-between gap-6 rounded-full bg-brand py-2.5 pl-8 pr-2.5 font-display text-lg font-semibold text-ink transition duration-300 hover:scale-[1.03] hover:bg-brand-hover active:scale-[0.98] sm:w-auto sm:text-xl"
    >
      {/* Pulse ring: sits behind the button and keeps expanding outward. */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 rounded-full bg-brand animate-cta-ping motion-reduce:hidden"
      />
      {/* Streak of light. */}
      <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-cta-shine motion-reduce:hidden" />
      </span>

      <span className="relative">
        {site.ctaLabel}
        <span className="sr-only"> (opens WhatsApp in a new tab)</span>
      </span>
      <span className="relative grid size-12 place-items-center rounded-full bg-brand-deep text-cream transition duration-300 group-hover:bg-ink">
        <ArrowRight
          size={22}
          weight="bold"
          aria-hidden
          className="animate-cta-nudge motion-reduce:animate-none"
        />
      </span>
    </a>
  );
}
