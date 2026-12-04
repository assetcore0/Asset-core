export const missionStatement = "We simplify operations so owners can focus on their community.";

export const missionClass =
  "font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-7xl";

/** Simple version for phones and tablets: the whole sentence, fully visible. */
export function MissionTextStatic() {
  return <h2 className={missionClass}>{missionStatement}</h2>;
}
