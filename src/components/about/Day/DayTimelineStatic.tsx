import { DayItems, trackClass } from "./DayItems";

/** Simple version for phones and tablets: a plain vertical line behind the steps. */
export function DayTimelineStatic() {
  return (
    <div className="relative">
      <div aria-hidden className={trackClass} />
      <DayItems />
    </div>
  );
}
