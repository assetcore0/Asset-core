import { readinessCardClass, ReadinessItems, readinessTotal } from "./ReadinessItems";

/** Still card for phones and tablets: everything already ticked. */
export function ReadinessCardStatic() {
  return (
    <div className={readinessCardClass}>
      <ReadinessItems done={readinessTotal} />
    </div>
  );
}
