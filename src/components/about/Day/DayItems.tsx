import { dayItems } from "@/data/about";

/** The eight routines. Shared by the plain and the scroll-drawn timeline. */
export function DayItems() {
  return (
    <ol className="relative">
      {dayItems.map((item, i) => (
        <li key={item.title} className="relative pb-9 pl-12 last:pb-0">
          <span
            aria-hidden
            className="absolute left-0 top-0.5 grid size-7 place-items-center rounded-full border-2 border-brand-mid bg-cream text-[0.65rem] font-semibold tabular-nums text-brand-deep"
          >
            {i + 1}
          </span>
          <h3 className="font-display text-xl font-semibold tracking-tight md:text-2xl">
            {item.title}
          </h3>
          <p className="mt-1.5 max-w-[52ch] leading-relaxed text-ink-soft">{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Track that runs behind the dots, from the first dot to the last. */
export const trackClass = "absolute bottom-3 left-[13px] top-3 w-0.5 rounded-full bg-ink/15";
