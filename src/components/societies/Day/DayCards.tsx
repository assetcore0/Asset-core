import { dayItems } from "@/data/about";

/** Heading block shared by both versions of the day section. */
export function DayHeading() {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand">
        A day with Asset Core
      </p>
      <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance md:text-5xl">
        A typical day on your site.
      </h2>
      <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-cream/80 md:text-lg">
        From the first inspection to the last report, we stay on top of every detail.
      </p>
    </div>
  );
}

export const dayCardWidth = "w-[78vw] sm:w-[20rem] lg:w-[24rem]";

/** The eight routines as cards. No hooks, so the swipe carousel and the pinned scroll share them. */
export function DayCards() {
  return (
    <>
      {dayItems.map((item, i) => (
        <li
          key={item.title}
          className={`${dayCardWidth} flex shrink-0 snap-start flex-col rounded-3xl border border-cream/15 bg-cream/[0.06] p-7 md:p-8`}
        >
          <span className="font-display text-5xl font-semibold tabular-nums text-brand">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-10 font-display text-xl font-semibold tracking-tight md:text-2xl">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-cream/75 md:text-base">{item.body}</p>
        </li>
      ))}
    </>
  );
}
