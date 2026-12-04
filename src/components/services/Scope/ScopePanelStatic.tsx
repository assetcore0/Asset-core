import { panelClass, ScopeItems, type ScopeGroup } from "./ScopeItems";

/** Plain panel for phones and tablets: every row visible straight away. */
export function ScopePanelStatic({ group, dark }: { group: ScopeGroup; dark: boolean }) {
  return (
    <div className={panelClass(dark)}>
      <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
        {group.title}
      </h3>
      <ScopeItems items={group.items} dark={dark} />
    </div>
  );
}
